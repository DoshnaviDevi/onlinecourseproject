import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { courses, demoUser, storageKeys } from '../services/data';

const AuthContext = createContext();

const safeParse = (key, fallback) => {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (error) {
    return fallback;
  }
};

const createProgressState = (course) => ({
  completedLessons: [],
  lastLesson: course.lessons[0]?.id || null
});

const buildUserFromData = (userData) => {
  const progress = {};
  courses.forEach((course) => {
    if (!userData.progress || !userData.progress[course.id]) {
      progress[course.id] = createProgressState(course);
    } else {
      progress[course.id] = userData.progress[course.id];
    }
  });

  return {
    ...demoUser,
    ...userData,
    enrollments: userData.enrollments || [],
    completedCourses: userData.completedCourses || [],
    progress,
    notifications: {
      ...demoUser.notifications,
      ...(userData.notifications || {})
    }
  };
};

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const storedUsers = safeParse(storageKeys.users, [demoUser]);
    return storedUsers.map((user) => buildUserFromData(user));
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const storedUser = safeParse(storageKeys.currentUser, null);
    return storedUser ? buildUserFromData(storedUser) : null;
  });
  const [theme, setTheme] = useState(() => safeParse(storageKeys.theme, 'light'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.localStorage.setItem(storageKeys.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      window.localStorage.setItem(storageKeys.currentUser, JSON.stringify(currentUser));
    } else {
      window.localStorage.removeItem(storageKeys.currentUser);
    }
  }, [currentUser]);

  useEffect(() => {
    window.localStorage.setItem(storageKeys.theme, JSON.stringify(theme));
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    setLoading(false);
  }, []);

  const login = useCallback((email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const match = users.find(
      (user) => user.email.toLowerCase() === normalizedEmail && user.password === password
    );

    if (!match) {
      throw new Error('Invalid email or password.');
    }

    const activeUser = buildUserFromData(match);
    setCurrentUser(activeUser);
    return activeUser;
  }, [users]);

  const register = useCallback(({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((user) => user.email.toLowerCase() === normalizedEmail)) {
      throw new Error('An account with this email already exists.');
    }

    const initialUser = buildUserFromData({
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      bio: 'New EduBuddy learner ready to grow.',
      location: 'Your city',
      enrollments: [],
      completedCourses: [],
      progress: {},
      notifications: { email: true, push: true, weeklySummary: true }
    });

    const updatedUsers = [...users, initialUser];
    setUsers(updatedUsers);
    setCurrentUser(initialUser);
    return initialUser;
  }, [users]);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const updateProfile = useCallback((updates) => {
    if (!currentUser) return null;

    const nextUser = {
      ...currentUser,
      ...updates,
      notifications: {
        ...currentUser.notifications,
        ...(updates.notifications || {})
      }
    };

    setCurrentUser(nextUser);
    setUsers((prev) =>
      prev.map((user) => (user.id === currentUser.id ? nextUser : user))
    );
    return nextUser;
  }, [currentUser]);

  const enrollCourse = useCallback((courseId) => {
    if (!currentUser) return null;
    const course = courses.find((item) => item.id === courseId);
    if (!course) return null;

    const progressEntry = currentUser.progress[courseId] || createProgressState(course);
    const nextUser = {
      ...currentUser,
      enrollments: currentUser.enrollments.includes(courseId)
        ? currentUser.enrollments
        : [...currentUser.enrollments, courseId],
      progress: {
        ...currentUser.progress,
        [courseId]: progressEntry
      }
    };

    setCurrentUser(nextUser);
    setUsers((prev) => prev.map((user) => (user.id === currentUser.id ? nextUser : user)));
    return nextUser;
  }, [currentUser]);

  const markLessonComplete = useCallback((courseId, lessonId) => {
    if (!currentUser) return null;

    const course = courses.find((item) => item.id === courseId);
    if (!course) return null;

    const courseProgress = currentUser.progress[courseId] || createProgressState(course);
    const completedLessonIds = new Set(courseProgress.completedLessons || []);
    completedLessonIds.add(lessonId);

    const completedLessons = [...completedLessonIds];
    const isCompleted = completedLessons.length >= course.lessons.length;

    const nextUser = {
      ...currentUser,
      progress: {
        ...currentUser.progress,
        [courseId]: {
          completedLessons,
          lastLesson: lessonId
        }
      },
      completedCourses: isCompleted && !currentUser.completedCourses.includes(courseId)
        ? [...currentUser.completedCourses, courseId]
        : currentUser.completedCourses
    };

    setCurrentUser(nextUser);
    setUsers((prev) => prev.map((user) => (user.id === currentUser.id ? nextUser : user)));
    return nextUser;
  }, [currentUser]);

  const getCourseProgress = useCallback((courseId) => {
    const user = currentUser;
    if (!user || !user.progress || !user.progress[courseId]) {
      return { percent: 0, completedLessons: 0, totalLessons: 0 };
    }

    const course = courses.find((item) => item.id === courseId);
    const totalLessons = course?.lessons.length || 0;
    const completedLessons = user.progress[courseId].completedLessons?.length || 0;
    return {
      percent: totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0,
      completedLessons,
      totalLessons
    };
  }, [currentUser]);

  const getOverallProgress = useCallback(() => {
    if (!currentUser || !currentUser.enrollments.length) {
      return 0;
    }

    let totalCompleted = 0;
    let totalLessons = 0;

    currentUser.enrollments.forEach((courseId) => {
      const course = courses.find((item) => item.id === courseId);
      if (!course) return;
      const progress = currentUser.progress[courseId] || { completedLessons: [] };
      totalCompleted += progress.completedLessons?.length || 0;
      totalLessons += course.lessons.length;
    });

    if (!totalLessons) return 0;
    return Math.round((totalCompleted / totalLessons) * 100);
  }, [currentUser]);

  const value = useMemo(
    () => ({
      users,
      currentUser,
      theme,
      loading,
      login,
      register,
      logout,
      updateProfile,
      enrollCourse,
      markLessonComplete,
      setTheme,
      getCourseProgress,
      getOverallProgress
    }),
    [users, currentUser, theme, loading, login, register, logout, updateProfile, enrollCourse, markLessonComplete, getCourseProgress, getOverallProgress]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

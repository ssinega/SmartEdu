import React from 'react';
import BaseLayout from './BaseLayout';

export const StudentLayout = ({ children, user, onLogout }) => (
    <BaseLayout role="student" user={user} onLogout={onLogout}>
        {children}
    </BaseLayout>
);

export const TeacherLayout = ({ children, user, onLogout }) => (
    <BaseLayout role="teacher" user={user} onLogout={onLogout}>
        {children}
    </BaseLayout>
);

export const AdminLayout = ({ children, user, onLogout }) => (
    <BaseLayout role="admin" user={user} onLogout={onLogout}>
        {children}
    </BaseLayout>
);

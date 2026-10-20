"use client";

import React from 'react';
import { Refine, ResourceProps } from '@refinedev/core';
import routerProvider from '@refinedev/nextjs-router/app';
import { dataProvider } from './dataProvider';
import { authProvider } from './authProvider';

export const adminResources: ResourceProps[] = [
  {
    name: 'dashboard',
    list: '/admin',
    meta: {
      label: 'Overview',
      icon: 'LayoutDashboard',
    },
  },
  {
    name: 'events',
    list: '/admin/events',
    create: '/admin/events/new',
    edit: '/admin/events/:id/edit',
    show: '/admin/events/:id',
    meta: {
      label: 'Events',
      icon: 'Calendar',
    },
  },
  {
    name: 'schedule',
    list: '/admin/schedule',
    meta: {
      label: 'Schedule',
      icon: 'Calendar',
    },
  },
  {
    name: 'registrations',
    list: '/admin/registrations',
    meta: {
      label: 'Registrations',
      icon: 'Users',
    },
  },
  {
    name: 'check-in',
    list: '/admin/check-in',
    meta: {
      label: 'Live Check-In',
      icon: 'ScanLine',
    },
  },
  {
    name: 'payments',
    list: '/admin/payments',
    meta: {
      label: 'Payments',
      icon: 'CreditCard',
    },
  },
  {
    name: 'users',
    list: '/admin/users',
    meta: {
      label: 'Users',
      icon: 'Shield',
    },
  },
  {
    name: 'theme',
    list: '/admin/theme',
    meta: {
      label: 'Theme Customizer',
      icon: 'Palette',
    },
  },
  {
    name: 'content',
    list: '/admin/content',
    meta: {
      label: 'CMS & Content',
      icon: 'FileText',
    },
  },
  {
    name: 'announcements',
    list: '/admin/content',
    meta: {
      label: 'Announcements',
      hide: true,
    },
  },
  {
    name: 'audit-log',
    list: '/admin/audit-log',
    meta: {
      label: 'Audit Log',
      icon: 'ScrollText',
    },
  },
];

export function RefineAdminProvider({ children }: { children: React.ReactNode }) {
  return (
    <Refine
      routerProvider={routerProvider}
      dataProvider={dataProvider}
      authProvider={authProvider}
      resources={adminResources}
      options={{
        syncWithLocation: true,
        warnWhenUnsavedChanges: false,
      }}
    >
      {children}
    </Refine>
  );
}

export { dataProvider, authProvider };

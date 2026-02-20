import React from 'react';

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface BookingData {
  ownerName: string;
  phone: string;
  email: string;
  petName: string;
  petType: string;
  packageId: string;
  date: string;
  notes: string;
}

export enum BookingStatus {
  Pending = 'Pending',
  Confirmed = 'Confirmed',
  Completed = 'Completed',
}

export interface AdminStat {
  label: string;
  value: string | number;
  icon: React.ReactNode;
}
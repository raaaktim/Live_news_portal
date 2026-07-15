/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Article {
  id: string;
  title: string;
  summary: string;
  url: string;
  imageUrl?: string;
  source: string;
  category: string;
  publishedAt: string; // ISO string or human readable
  language: 'en' | 'bn';
}

export interface WeatherData {
  city: string;
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  iconCode: number; // Open-Meteo weather code or general icon string
}

export interface CurrencyData {
  base: string;
  rates: {
    BDT: number;
    USD: number;
    EUR: number;
    GBP: number;
    INR: number;
  };
  lastUpdated: string;
}

export interface CricketMatch {
  id: string;
  series: string;
  teamA: string;
  teamB: string;
  scoreA?: string;
  scoreB?: string;
  oversA?: string;
  oversB?: string;
  status: string; // "Live", "Completed", "Upcoming"
  venue: string;
  toss?: string;
}

export type CategoryType =
  | 'home'
  | 'bangladesh'
  | 'global'
  | 'business'
  | 'sports'
  | 'technology'
  | 'entertainment'
  | 'science-health'
  | 'opinion';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MemoryImage {
  id: string;
  url: string;
  caption: string;
  date?: string;
  isCustom?: boolean;
}

export interface StoryEpisode {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  text: string;
  interactiveText?: string;
  choices?: string[];
  responseByChoice?: Record<string, string>;
}

export interface HamsterSound {
  id: string;
  name: string;
  emoji: string;
  audioBlobUrl?: string;
  frequency: string;
  description: string;
}

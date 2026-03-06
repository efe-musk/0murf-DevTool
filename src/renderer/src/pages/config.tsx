import { ComponentPage } from './ComponentPage'
import { SettingsPage } from './SettingsPage'
import { JsonToModel } from './JsonToModel'
import { HtmlPage } from './HtmlPage'
export const PAGES = {
    'Component': ComponentPage,
    'JsonToModel': JsonToModel,
    'HtmlPage': HtmlPage,
    'Controller': () => <div className="p-10 opacity-30 italic">Logic Module Pending...</div>,
    'Settings': SettingsPage
} as const;

export type PageId = keyof typeof PAGES;
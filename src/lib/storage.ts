import { ApplicationData } from '@/types/application'
import { User, Message } from '@/types/user'

// Storage keys
const STORAGE_KEYS = {
  USER: 'user',
  CURRENT_APPLICATION_ID: 'currentApplicationId',
  APPLICATION_PREFIX: 'application_',
  MESSAGES_PREFIX: 'messages_',
  FUNDING_FILTERS: 'fundingFilters',
  FORM_DRAFTS_PREFIX: 'form_draft_',
  USER_PREFERENCES: 'userPreferences',
} as const

// Generic storage utilities
class LocalStorageManager {
  /**
   * Safely get item from localStorage with JSON parsing
   */
  static getItem<T>(key: string): T | null {
    if (typeof window === 'undefined') return null
    
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error(`Error parsing localStorage item "${key}":`, error)
      this.removeItem(key) // Remove corrupted data
      return null
    }
  }

  /**
   * Safely set item in localStorage with JSON stringification
   */
  static setItem<T>(key: string, value: T): boolean {
    if (typeof window === 'undefined') return false
    
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Error setting localStorage item "${key}":`, error)
      return false
    }
  }

  /**
   * Remove item from localStorage
   */
  static removeItem(key: string): void {
    if (typeof window === 'undefined') return
    
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error(`Error removing localStorage item "${key}":`, error)
    }
  }

  /**
   * Clear all items with a specific prefix
   */
  static clearItemsWithPrefix(prefix: string): void {
    if (typeof window === 'undefined') return
    
    try {
      const keys = Object.keys(localStorage)
      keys.forEach(key => {
        if (key.startsWith(prefix)) {
          localStorage.removeItem(key)
        }
      })
    } catch (error) {
      console.error(`Error clearing localStorage items with prefix "${prefix}":`, error)
    }
  }

  /**
   * Get all keys with a specific prefix
   */
  static getKeysWithPrefix(prefix: string): string[] {
    if (typeof window === 'undefined') return []
    
    try {
      const keys = Object.keys(localStorage)
      return keys.filter(key => key.startsWith(prefix))
    } catch (error) {
      console.error(`Error getting localStorage keys with prefix "${prefix}":`, error)
      return []
    }
  }

  /**
   * Get storage usage information
   */
  static getStorageInfo(): { used: number; available: number; percentage: number } {
    if (typeof window === 'undefined') return { used: 0, available: 0, percentage: 0 }
    
    try {
      let used = 0
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          used += localStorage[key].length + key.length
        }
      }
      
      // Approximate localStorage limit (varies by browser, typically ~5-10MB)
      const available = 5 * 1024 * 1024 // 5MB
      const percentage = Math.round((used / available) * 100)
      
      return { used, available, percentage }
    } catch (error) {
      console.error('Error getting storage info:', error)
      return { used: 0, available: 0, percentage: 0 }
    }
  }
}

// User-specific storage utilities
export class UserStorage {
  static saveUser(user: User): boolean {
    return LocalStorageManager.setItem(STORAGE_KEYS.USER, user)
  }

  static getUser(): User | null {
    return LocalStorageManager.getItem<User>(STORAGE_KEYS.USER)
  }

  static removeUser(): void {
    LocalStorageManager.removeItem(STORAGE_KEYS.USER)
    // Also clear user-specific data
    const userId = this.getUser()?.id
    if (userId) {
      LocalStorageManager.removeItem(`${STORAGE_KEYS.MESSAGES_PREFIX}${userId}`)
    }
  }

  static saveUserPreferences(preferences: any): boolean {
    return LocalStorageManager.setItem(STORAGE_KEYS.USER_PREFERENCES, preferences)
  }

  static getUserPreferences<T>(): T | null {
    return LocalStorageManager.getItem<T>(STORAGE_KEYS.USER_PREFERENCES)
  }
}

// Application-specific storage utilities
export class ApplicationStorage {
  static saveApplication(application: Partial<ApplicationData>): boolean {
    if (!application.id) return false
    
    const success = LocalStorageManager.setItem(
      `${STORAGE_KEYS.APPLICATION_PREFIX}${application.id}`,
      application
    )
    
    if (success) {
      // Also update current application ID
      LocalStorageManager.setItem(STORAGE_KEYS.CURRENT_APPLICATION_ID, application.id)
    }
    
    return success
  }

  static getApplication(applicationId: string): Partial<ApplicationData> | null {
    return LocalStorageManager.getItem<Partial<ApplicationData>>(
      `${STORAGE_KEYS.APPLICATION_PREFIX}${applicationId}`
    )
  }

  static getCurrentApplicationId(): string | null {
    return LocalStorageManager.getItem<string>(STORAGE_KEYS.CURRENT_APPLICATION_ID)
  }

  static getCurrentApplication(): Partial<ApplicationData> | null {
    const currentId = this.getCurrentApplicationId()
    return currentId ? this.getApplication(currentId) : null
  }

  static getAllApplications(): Partial<ApplicationData>[] {
    const keys = LocalStorageManager.getKeysWithPrefix(STORAGE_KEYS.APPLICATION_PREFIX)
    const applications: Partial<ApplicationData>[] = []
    
    keys.forEach(key => {
      const app = LocalStorageManager.getItem<Partial<ApplicationData>>(key)
      if (app) applications.push(app)
    })
    
    return applications.sort((a, b) => {
      const dateA = new Date(a.updatedAt || a.createdAt || 0)
      const dateB = new Date(b.updatedAt || b.createdAt || 0)
      return dateB.getTime() - dateA.getTime() // Most recent first
    })
  }

  static removeApplication(applicationId: string): void {
    LocalStorageManager.removeItem(`${STORAGE_KEYS.APPLICATION_PREFIX}${applicationId}`)
    
    // Clear current application ID if it matches
    const currentId = this.getCurrentApplicationId()
    if (currentId === applicationId) {
      LocalStorageManager.removeItem(STORAGE_KEYS.CURRENT_APPLICATION_ID)
    }
  }

  static clearAllApplications(): void {
    LocalStorageManager.clearItemsWithPrefix(STORAGE_KEYS.APPLICATION_PREFIX)
    LocalStorageManager.removeItem(STORAGE_KEYS.CURRENT_APPLICATION_ID)
  }

  static saveFormDraft(formId: string, data: any): boolean {
    return LocalStorageManager.setItem(
      `${STORAGE_KEYS.FORM_DRAFTS_PREFIX}${formId}`,
      {
        ...data,
        savedAt: new Date().toISOString(),
      }
    )
  }

  static getFormDraft<T>(formId: string): T | null {
    return LocalStorageManager.getItem<T>(`${STORAGE_KEYS.FORM_DRAFTS_PREFIX}${formId}`)
  }

  static removeFormDraft(formId: string): void {
    LocalStorageManager.removeItem(`${STORAGE_KEYS.FORM_DRAFTS_PREFIX}${formId}`)
  }
}

// Message storage utilities
export class MessageStorage {
  static saveMessages(userId: string, messages: Message[]): boolean {
    return LocalStorageManager.setItem(
      `${STORAGE_KEYS.MESSAGES_PREFIX}${userId}`,
      messages
    )
  }

  static getMessages(userId: string): Message[] {
    return LocalStorageManager.getItem<Message[]>(`${STORAGE_KEYS.MESSAGES_PREFIX}${userId}`) || []
  }

  static addMessage(userId: string, message: Message): boolean {
    const existingMessages = this.getMessages(userId)
    const updatedMessages = [message, ...existingMessages]
    return this.saveMessages(userId, updatedMessages)
  }

  static markMessageAsRead(userId: string, messageId: string): boolean {
    const messages = this.getMessages(userId)
    const updatedMessages = messages.map(msg =>
      msg.id === messageId
        ? { ...msg, isRead: true, readAt: new Date().toISOString() }
        : msg
    )
    return this.saveMessages(userId, updatedMessages)
  }

  static getUnreadCount(userId: string): number {
    const messages = this.getMessages(userId)
    return messages.filter(msg => !msg.isRead).length
  }
}

// Filter and preference storage
export class FilterStorage {
  static saveFundingFilters(filters: any): boolean {
    return LocalStorageManager.setItem(STORAGE_KEYS.FUNDING_FILTERS, filters)
  }

  static getFundingFilters<T>(): T | null {
    return LocalStorageManager.getItem<T>(STORAGE_KEYS.FUNDING_FILTERS)
  }
}

// Storage cleanup utilities
export class StorageCleanup {
  /**
   * Clean up old data based on timestamps
   */
  static cleanupOldData(maxAgeInDays: number = 30): void {
    const maxAge = maxAgeInDays * 24 * 60 * 60 * 1000 // Convert to milliseconds
    const now = Date.now()

    // Clean up old applications
    const appKeys = LocalStorageManager.getKeysWithPrefix(STORAGE_KEYS.APPLICATION_PREFIX)
    appKeys.forEach(key => {
      const app = LocalStorageManager.getItem<Partial<ApplicationData>>(key)
      if (app && app.updatedAt) {
        const updatedTime = new Date(app.updatedAt).getTime()
        if (now - updatedTime > maxAge && app.status === 'DRAFT') {
          LocalStorageManager.removeItem(key)
        }
      }
    })

    // Clean up old form drafts
    const draftKeys = LocalStorageManager.getKeysWithPrefix(STORAGE_KEYS.FORM_DRAFTS_PREFIX)
    draftKeys.forEach(key => {
      const draft = LocalStorageManager.getItem<any>(key)
      if (draft && draft.savedAt) {
        const savedTime = new Date(draft.savedAt).getTime()
        if (now - savedTime > maxAge) {
          LocalStorageManager.removeItem(key)
        }
      }
    })
  }

  /**
   * Get storage usage report
   */
  static getStorageReport(): {
    totalItems: number
    applications: number
    messages: number
    drafts: number
    storageInfo: { used: number; available: number; percentage: number }
  } {
    const appKeys = LocalStorageManager.getKeysWithPrefix(STORAGE_KEYS.APPLICATION_PREFIX)
    const messageKeys = LocalStorageManager.getKeysWithPrefix(STORAGE_KEYS.MESSAGES_PREFIX)
    const draftKeys = LocalStorageManager.getKeysWithPrefix(STORAGE_KEYS.FORM_DRAFTS_PREFIX)
    
    return {
      totalItems: Object.keys(localStorage || {}).length,
      applications: appKeys.length,
      messages: messageKeys.length,
      drafts: draftKeys.length,
      storageInfo: LocalStorageManager.getStorageInfo(),
    }
  }
}

// Export all storage utilities
export { LocalStorageManager }
export default {
  User: UserStorage,
  Application: ApplicationStorage,
  Message: MessageStorage,
  Filter: FilterStorage,
  Cleanup: StorageCleanup,
  Manager: LocalStorageManager,
}
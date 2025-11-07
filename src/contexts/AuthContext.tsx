'use client'

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'
import { User, AuthState, Message } from '@/types/user'

// Auth actions
type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_USER'; payload: User }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'REGISTER'; payload: User }
  | { type: 'UPDATE_PROFILE'; payload: Partial<User> }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'MARK_MESSAGE_READ'; payload: string }
  | { type: 'SET_ANONYMOUS'; payload: boolean }
  | { type: 'CONVERT_ANONYMOUS_TO_USER'; payload: User }

// Initial state
const initialState: AuthState & { messages: Message[] } = {
  user: null,
  isAuthenticated: false,
  isAnonymous: true, // Standardmäßig anonym
  isLoading: false,
  error: null,
  messages: [],
}

// Reducer
function authReducer(state: typeof initialState, action: AuthAction): typeof initialState {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      }

    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        isAnonymous: false,
        isLoading: false,
        error: null,
      }

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      }

    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isAnonymous: false,
        isLoading: false,
        error: null,
      }

    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isAnonymous: true,
        isLoading: false,
        error: null,
        messages: [],
      }

    case 'REGISTER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isAnonymous: false,
        isLoading: false,
        error: null,
      }

    case 'UPDATE_PROFILE':
      if (!state.user) return state
      return {
        ...state,
        user: {
          ...state.user,
          ...action.payload,
        },
      }

    case 'ADD_MESSAGE':
      return {
        ...state,
        messages: [action.payload, ...state.messages],
      }

    case 'MARK_MESSAGE_READ':
      return {
        ...state,
        messages: state.messages.map(message =>
          message.id === action.payload
            ? { ...message, isRead: true, readAt: new Date().toISOString() }
            : message
        ),
      }

    case 'SET_ANONYMOUS':
      return {
        ...state,
        isAnonymous: action.payload,
        isAuthenticated: !action.payload,
        user: action.payload ? null : state.user,
      }

    case 'CONVERT_ANONYMOUS_TO_USER':
      // Konvertiert einen anonymen Nutzer zu einem registrierten Nutzer
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isAnonymous: false,
        isLoading: false,
        error: null,
      }

    default:
      return state
  }
}

// Context
const AuthContext = createContext<{
  state: typeof initialState
  dispatch: React.Dispatch<AuthAction>
} | null>(null)

// Provider component
interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        dispatch({ type: 'SET_USER', payload: parsedUser })
        
        // Load messages for the user
        const savedMessages = localStorage.getItem(`messages_${parsedUser.id}`)
        if (savedMessages) {
          const parsedMessages = JSON.parse(savedMessages)
          parsedMessages.forEach((message: Message) => {
            dispatch({ type: 'ADD_MESSAGE', payload: message })
          })
        }
      } catch (error) {
        console.error('Error loading saved user:', error)
        localStorage.removeItem('user')
      }
    }
  }, [])

  // Save user to localStorage when it changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('user', JSON.stringify(state.user))
    } else {
      localStorage.removeItem('user')
    }
  }, [state.user?.id, state.user?.email])

  // Save messages to localStorage when they change
  useEffect(() => {
    if (state.user && state.messages.length > 0) {
      localStorage.setItem(`messages_${state.user.id}`, JSON.stringify(state.messages))
    }
  }, [state.messages.length, state.user?.id])

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use the auth context
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Custom hooks for specific actions
export function useAuthActions() {
  const { dispatch } = useAuth()

  return {
    login: async (email: string, password: string) => {
      dispatch({ type: 'SET_LOADING', payload: true })
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock user data
        const user: User = {
          id: `user_${Date.now()}`,
          email,
          firstName: 'Max',
          lastName: 'Mustermann',
          isRegistered: true,
          registrationDate: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          verificationStatus: 'verified', // Existing users are verified
          registrationType: 'simple',
          bundIdVerified: false,
          profile: {
            salutation: 'HERR',
            preferences: {
              language: 'de',
              notifications: {
                email: true,
                sms: false,
                push: true,
              },
              newsletter: false,
            },
          },
        }
        
        dispatch({ type: 'LOGIN', payload: user })
        return user
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Anmeldung fehlgeschlagen' })
        throw error
      }
    },

    register: async (userData: {
      email: string
      firstName: string
      lastName: string
      salutation: 'HERR' | 'FRAU' | 'DIVERS'
      phone?: string
    }) => {
      dispatch({ type: 'SET_LOADING', payload: true })

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        const user: User = {
          id: `user_${Date.now()}`,
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          isRegistered: true,
          registrationDate: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          verificationStatus: 'unverified', // New registrations start as unverified
          registrationType: 'simple',
          bundIdVerified: false,
          profile: {
            salutation: userData.salutation,
            phone: userData.phone,
            preferences: {
              language: 'de',
              notifications: {
                email: true,
                sms: false,
                push: true,
              },
              newsletter: false,
            },
          },
        }
        
        dispatch({ type: 'REGISTER', payload: user })
        return user
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Registrierung fehlgeschlagen' })
        throw error
      }
    },

    logout: () => {
      dispatch({ type: 'LOGOUT' })
      localStorage.removeItem('user')
      localStorage.removeItem('currentApplicationId')
    },

    updateProfile: (data: Partial<User>) => {
      dispatch({ type: 'UPDATE_PROFILE', payload: data })
    },

    addMessage: (message: Message) => {
      dispatch({ type: 'ADD_MESSAGE', payload: message })
    },

    markMessageAsRead: (messageId: string) => {
      dispatch({ type: 'MARK_MESSAGE_READ', payload: messageId })
    },

    setError: (error: string | null) => {
      dispatch({ type: 'SET_ERROR', payload: error })
    },

    clearError: () => {
      dispatch({ type: 'SET_ERROR', payload: null })
    },

    setAnonymous: (isAnonymous: boolean) => {
      dispatch({ type: 'SET_ANONYMOUS', payload: isAnonymous })
    },

    continueAsAnonymous: () => {
      dispatch({ type: 'SET_ANONYMOUS', payload: true })
    },

    convertAnonymousToUser: async (userData: {
      email: string
      firstName: string
      lastName: string
      salutation: 'HERR' | 'FRAU' | 'DIVERS'
      phone?: string
      password: string
    }) => {
      dispatch({ type: 'SET_LOADING', payload: true })

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        // Get existing anonymous application data
        const existingApplicationId = localStorage.getItem('currentApplicationId')

        const user: User = {
          id: `user_${Date.now()}`,
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          isRegistered: true,
          registrationDate: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          verificationStatus: 'unverified', // Converted anonymous users start as unverified
          registrationType: 'simple',
          bundIdVerified: false,
          profile: {
            salutation: userData.salutation,
            phone: userData.phone,
            preferences: {
              language: 'de',
              notifications: {
                email: true,
                sms: false,
                push: true,
              },
              newsletter: false,
            },
          },
        }

        // Migriere anonyme Daten zum neuen User
        if (existingApplicationId) {
          const anonymousData = localStorage.getItem(`application_${existingApplicationId}`)
          if (anonymousData) {
            // Speichere die Daten unter dem neuen User
            localStorage.setItem(`application_${user.id}_${existingApplicationId}`, anonymousData)
          }
        }

        dispatch({ type: 'CONVERT_ANONYMOUS_TO_USER', payload: user })
        return user
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Konvertierung fehlgeschlagen' })
        throw error
      }
    },
  }
}
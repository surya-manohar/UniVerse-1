// Matches: GET/PUT /api/users/me, POST /api/users/me/avatar

export type UserRole = 'STUDENT' | 'ADMIN'

export interface UserProfile {
  id: string
  fullName: string
  email: string
  universityName: string | null
  verified: boolean
  role: UserRole
  avatarUrl: string | null
  trustScore: number
}

export interface UpdateProfileRequest {
  fullName: string
  universityName?: string
}
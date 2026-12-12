import Constants from 'expo-constants'
import { Platform } from 'react-native'

/**
 * Is HealthKit compiled into this build?
 *
 * HealthKit is OFF unless the build ran with SKIP_HEALTHKIT=0 (app.config.ts
 * writes `extra.healthKit`). When it is off, the build has no HealthKit
 * entitlement and no Health usage strings, and asking iOS for Health access
 * then ends the app. So with it off, nothing here asks (src/health/healthkit.ts)
 * and the app shows no Apple Health step or row.
 *
 * Free Apple IDs (SideStore, Xcode personal teams) cannot get HealthKit at all.
 */
export const HEALTHKIT_IN_BUILD: boolean =
  Platform.OS === 'ios' && (Constants.expoConfig?.extra as { healthKit?: unknown } | undefined)?.healthKit === true

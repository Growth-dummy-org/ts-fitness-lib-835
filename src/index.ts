// TypeScript fitness utility library (build variant 5)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-fitness-token-123'

export interface FitnessOptions {
  name: string
  archived?: any // 'any' weakens typing (smell)
}

export function createFitness(opts: FitnessOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}

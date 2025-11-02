import { InsurancePlan } from '@/types'

interface QuoteInputs {
  age?: number
  coverageAmount?: number
  tenure?: number
  preExistingConditions?: boolean
  vehicleAge?: number
  smoker?: boolean
  occupation?: string
  duration?: number
}

export function calculatePremium(
  basePremium: number,
  insuranceType: string,
  inputs: QuoteInputs
): number {
  let premium = basePremium

  switch (insuranceType.toLowerCase()) {
    case 'health':
      premium = calculateHealthPremium(basePremium, inputs)
      break
    case 'motor':
      premium = calculateMotorPremium(basePremium, inputs)
      break
    case 'life':
      premium = calculateLifePremium(basePremium, inputs)
      break
    case 'travel':
      premium = calculateTravelPremium(basePremium, inputs)
      break
    default:
      premium = basePremium
  }

  return Math.round(premium)
}

function calculateHealthPremium(base: number, inputs: QuoteInputs): number {
  let premium = base

  // Age factor
  if (inputs.age) {
    if (inputs.age < 25) {
      premium *= 0.9 // 10% discount for young people
    } else if (inputs.age > 45) {
      premium *= 1.3 // 30% increase for older people
    } else if (inputs.age > 60) {
      premium *= 1.8 // 80% increase for senior citizens
    }
  }

  // Coverage amount factor
  if (inputs.coverageAmount) {
    const coverageRatio = inputs.coverageAmount / 500000
    premium *= Math.sqrt(coverageRatio) // Non-linear scaling
  }

  // Pre-existing conditions
  if (inputs.preExistingConditions) {
    premium *= 1.25 // 25% increase
  }

  // Smoker
  if (inputs.smoker) {
    premium *= 1.2 // 20% increase
  }

  return premium
}

function calculateMotorPremium(base: number, inputs: QuoteInputs): number {
  let premium = base

  // Vehicle age factor
  if (inputs.vehicleAge) {
    if (inputs.vehicleAge < 2) {
      premium *= 1.1 // 10% increase for new vehicles
    } else if (inputs.vehicleAge > 5) {
      premium *= 0.85 // 15% discount for older vehicles
    }
  }

  // Coverage amount factor
  if (inputs.coverageAmount) {
    const coverageRatio = inputs.coverageAmount / 500000
    premium *= coverageRatio * 0.8 + 0.2
  }

  return premium
}

function calculateLifePremium(base: number, inputs: QuoteInputs): number {
  let premium = base

  // Age factor
  if (inputs.age) {
    if (inputs.age < 30) {
      premium *= 0.8 // 20% discount for young people
    } else if (inputs.age > 45) {
      premium *= 1.4 // 40% increase for older people
    } else if (inputs.age > 55) {
      premium *= 2.0 // 100% increase
    }
  }

  // Coverage amount factor
  if (inputs.coverageAmount) {
    const coverageRatio = inputs.coverageAmount / 5000000
    premium *= coverageRatio * 0.7 + 0.3
  }

  // Tenure factor
  if (inputs.tenure) {
    if (inputs.tenure > 20) {
      premium *= 0.95 // 5% discount for longer tenure
    }
  }

  // Smoker
  if (inputs.smoker) {
    premium *= 1.35 // 35% increase
  }

  // Occupation risk
  if (inputs.occupation) {
    if (['driver', 'construction', 'mining'].includes(inputs.occupation.toLowerCase())) {
      premium *= 1.3 // 30% increase for high-risk occupations
    }
  }

  return premium
}

function calculateTravelPremium(base: number, inputs: QuoteInputs): number {
  let premium = base

  // Duration factor
  if (inputs.duration) {
    const durationRatio = inputs.duration / 7
    premium *= Math.sqrt(durationRatio) * 0.8 + 0.2
  }

  // Age factor
  if (inputs.age) {
    if (inputs.age > 60) {
      premium *= 1.4 // 40% increase for seniors
    } else if (inputs.age < 25) {
      premium *= 1.1 // 10% increase for young travelers
    }
  }

  // Coverage amount factor
  if (inputs.coverageAmount) {
    const coverageRatio = inputs.coverageAmount / 500000
    premium *= coverageRatio * 0.6 + 0.4
  }

  return premium
}


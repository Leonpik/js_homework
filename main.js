function sumArray(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0)
}

function doubleArrayElements(numbers) {
  return numbers.map((number) => number * 2)
}

class SkillsManager {
  constructor() {
    this.skills = []
  }

  addSkill(skill) {
    if (typeof skill !== 'string' || skill.length < 2) {
      return null
    }

    this.skills.push(skill)
    return skill
  }

  getAllSkills() {
    return this.skills
  }
}

function DateCalculator(initialDate) {
  const date = new Date(initialDate)

  this.addDays = function (days) {
    date.setUTCDate(date.getUTCDate() + days)
  }

  this.subtractDays = function (days) {
    date.setUTCDate(date.getUTCDate() - days)
  }

  this.getResult = function () {
    return date.toISOString().slice(0, 10)
  }
}

export { doubleArrayElements, sumArray, SkillsManager, DateCalculator }

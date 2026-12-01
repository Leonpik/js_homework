console.log('#5. JavaScript homework example file')

const counter = (function () {
  let count = 0

  return function (n) {
    if (n !== undefined) {
      count = n
    }
    return count++
  }
})()

const counterFactory = (function () {
  let count = 0

  return {
    value(n) {
      if (n !== undefined) {
        count = n
      }
      return count
    },
    increment() {
      count++
    },
    decrement() {
      count--
    },
  }
})()

const myPrint = (a, b, res) => `${a}^${b}=${res}`

const myPow = (a, b, callback) => {
  const pow = (base, exp) => {
    if (exp < 0) return 1 / pow(base, -exp)
    if (exp === 0) return 1
    return base * pow(base, exp - 1)
  }

  return callback(a, b, pow(a, b))
}

const myMax = (arr) => Math.max.apply(null, arr)

const myMul = (a, b) => a * b

const myDouble = myMul.bind(null, 2)
const myTriple = myMul.bind(null, 3)

export { counter, counterFactory, myPrint, myPow, myMax, myMul, myDouble, myTriple }

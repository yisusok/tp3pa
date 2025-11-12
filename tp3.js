function sumUnique(nums) {
  const set = new Set()
  for (const n of nums) if (Number.isFinite(n)) set.add(n)
  return [...set].reduce((a, b) => a + b, 0)
}
console.log(sumUnique([1, 2, 2, 3]))
console.log(sumUnique([1, '2', 2, 3, 'a']))

function pick(obj, keys) {
  const res = {}
  for (const k of keys) if (k in obj) res[k] = obj[k]
  return res
}
console.log(pick({ a: 1, b: 2, c: 3 }, ['a', 'c', 'z']))

function groupBy(list, keyOrFn) {
  const res = {}
  for (const item of list) {
    const key = typeof keyOrFn === 'function' ? keyOrFn(item) : item[keyOrFn]
    if (!res[key]) res[key] = []
    res[key].push(item)
  }
  return res
}
console.log(groupBy([{ t: 'a' }, { t: 'b' }, { t: 'a' }], 't'))
console.log(groupBy([6, 7, 8, 9], n => n % 2 ? 'impar' : 'par'))

function sortByMany(list, specs) {
  const arr = [...list]
  return arr.sort((a, b) => {
    for (const { key, dir } of specs) {
      if (a[key] < b[key]) return dir === 'asc' ? -1 : 1
      if (a[key] > b[key]) return dir === 'asc' ? 1 : -1
    }
    return 0
  })
}
const users = [
  { firstName: 'Ana', lastName: 'Zeta', age: 30 },
  { firstName: 'Juan', lastName: 'Alfa', age: 25 },
  { firstName: 'Luis', lastName: 'Alfa', age: 40 }
]
console.log(sortByMany(users, [{ key: 'lastName', dir: 'asc' }, { key: 'age', dir: 'desc' }]))

function deepEqual(a, b) {
  if (a === b) return true
  if (a === null || b === null || typeof a !== typeof b) return false
  if (typeof a !== 'object') return false
  const ka = Object.keys(a), kb = Object.keys(b)
  if (ka.length !== kb.length) return false
  for (const k of ka) if (!kb.includes(k) || !deepEqual(a[k], b[k])) return false
  return true
}
console.log(deepEqual({ x: [1, 2] }, { x: [1, 2] }))
console.log(deepEqual({ x: 1 }, { x: '1' }))

function isBalanced(s) {
  const stack = []
  const map = { '(': ')', '[': ']', '{': '}' }
  for (const ch of s) {
    if (map[ch]) stack.push(map[ch])
    else if ([')', ']', '}'].includes(ch) && stack.pop() !== ch) return false
  }
  return stack.length === 0
}
console.log(isBalanced("([]{})"))
console.log(isBalanced("(]"))
console.log(isBalanced("([)]"))

function wordFreq(text) {
  const map = new Map()
  const words = text.toLowerCase().replace(/[.,:;!?]/g, '').split(/\s+/).filter(Boolean)
  for (const w of words) map.set(w, (map.get(w) || 0) + 1)
  return map
}
console.log(wordFreq("Hola, hola! chau."))

function debounce(fn, delay) {
  let timer
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}
const sayHi = debounce(() => console.log("Hola!"), 1000)
sayHi()
sayHi()
setTimeout(sayHi, 1200)

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('Timeout')), ms)
    promise.then(v => { clearTimeout(t); resolve(v) })
           .catch(e => { clearTimeout(t); reject(e) })
  })
}
withTimeout(new Promise(r => setTimeout(() => r("ok"), 500)), 1000)
  .then(console.log)
  .catch(console.error)
withTimeout(new Promise(r => setTimeout(() => r("tarde"), 500)), 1000)
  .then(console.log)
  .catch(console.error)

function allSettledLite(promises) {
  return Promise.all(promises.map(p =>
    p.then(value => ({ status: 'fulfilled', value }))
     .catch(reason => ({ status: 'rejected', reason }))
  ))
}
const p1 = Promise.resolve(10)
const p2 = Promise.reject("error")
allSettledLite([p1, p2]).then(console.log)

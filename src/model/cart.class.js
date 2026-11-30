import Book from './book.class.js'

function createMemoryStorage() {
  const values = new Map()
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  }
}

export default class Cart {
  constructor({ storage = globalThis.localStorage, storageKey = 'batoibooks-cart' } = {}) {
    this.data = []
    this.storage = storage ?? createMemoryStorage()
    this.storageKey = storageKey
  }

  populate() {
    const savedCart = this.storage.getItem(this.storageKey)
    if (!savedCart) return

    const books = JSON.parse(savedCart)
    if (!Array.isArray(books)) throw new Error('El carrito guardado no es válido')
    this.data = books.map((book) => new Book(book))
  }

  save() {
    this.storage.setItem(this.storageKey, JSON.stringify(this.data))
  }

  getBookById(bookId) {
    return this.data.find((book) => book.id === bookId) ?? {}
  }

  addItem(book) {
    if (this.getBookById(book.id).id !== undefined) {
      throw new Error('El libro ya está en el carrito')
    }

    const copy = new Book({ ...book })
    this.data.push(copy)
    this.save()
    return copy
  }

  removeItem(bookId) {
    const index = this.data.findIndex((book) => book.id === bookId)

    if (index === -1) {
      throw new Error('El libro no está en el carrito')
    }

    const [book] = this.data.splice(index, 1)
    this.save()
    return book
  }

  clear() {
    this.data = []
    this.save()
  }

  toString() {
    return this.data.toString()
  }
}

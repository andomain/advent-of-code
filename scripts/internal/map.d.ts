// Bun supports Map.getOrInsert, but TypeScript 5.9 does not declare it.
interface Map<K, V> {
  getOrInsert(key: K, value: V): V;
}

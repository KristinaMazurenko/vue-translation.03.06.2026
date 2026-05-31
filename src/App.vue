<script setup>
import { computed, getCurrentInstance, inject, ref } from 'vue'

const isEnglish = ref(false)
const changeLanguage = inject('language')

const { proxy } = getCurrentInstance()

const text = computed(() => {
  isEnglish.value
  return proxy.$translate('title')
})

const buttonText = computed(() => {
  isEnglish.value
  return proxy.$translate('button')
})

function toggleLanguage() {
  isEnglish.value = !isEnglish.value
  changeLanguage(isEnglish.value ? 'en' : 'ru')
}
</script>

<template>
  <main>
    <p>{{ text }}</p>
    <button @click="toggleLanguage">{{ buttonText }}</button>
  </main>
</template>

<style scoped>
main {
  min-height: 100vh;
  display: grid;
  place-content: center;
  gap: 16px;
  text-align: center;
  font-family: Arial, sans-serif;
}

p {
  margin: 0;
  font-size: 24px;
}

button {
  padding: 10px 18px;
  border: 0;
  border-radius: 6px;
  background: #2563eb;
  color: white;
  font-size: 16px;
  cursor: pointer;
}
</style>
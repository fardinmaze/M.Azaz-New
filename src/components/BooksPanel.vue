<script setup>
import { lang, t } from '../i18n'
defineProps({ book: { type: Object, required: true } })
</script>

<template>
  <section id="books" class="books">
    <span class="spark spark--b1" aria-hidden="true"></span>
    <span class="spark spark--b2" aria-hidden="true"></span>
    <span class="spark spark--b3" aria-hidden="true"></span>
    <div class="books__text">
      <h2 class="books__title"><router-link to="/books">{{ t('nav.books') }}</router-link></h2>
      <p class="books__blurb">{{ lang === 'bn' ? t('booksLead') : book.blurb }}</p>
      <router-link class="btn" to="/books">{{ t('booksCta') }}</router-link>
    </div>
    <span class="books__art" aria-hidden="true">
      <img src="/assets/books-art.webp" alt="" loading="lazy" />
    </span>
  </section>
</template>

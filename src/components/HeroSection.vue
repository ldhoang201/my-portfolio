<script setup>
const resumeUrl = `${import.meta.env.BASE_URL}Le-Duoc-Hoang-TopCV.vn-101226.140033.pdf`
</script>

<template>
  <section class="hero" aria-label="Introduction">
    <div class="wrap hero-wrap">
      <div class="hero-copy">
        <span class="eyebrow">Full-stack Developer · Vietnam (UTC+7)</span>
        <h1>Full-stack developer,<br>building web applications<br>with a front-end focus.</h1>
        <div class="hero-bottom">
          <p class="hero-sub">I’m a developer at Arrow Technologies Vietnam, building web interfaces for production projects. I work with Vue, JavaScript, and TypeScript, and continue to grow across the full stack.</p>
          <nav class="hero-actions" aria-label="Contact and resume links">
            <a href="https://github.com/ldhoang201" target="_blank" rel="noopener">GitHub</a>
            <a href="mailto:lehoangtptn@gmail.com">Email</a>
            <a :href="resumeUrl" target="_blank" rel="noopener">Resume</a>
          </nav>
        </div>
      </div>
    </div>
  </section>
</template>

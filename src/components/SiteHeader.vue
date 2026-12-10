<script setup>
const resumeUrl = `${import.meta.env.BASE_URL}Le-Duoc-Hoang-TopCV.vn-101226.140033.pdf`
</script>

<template>
  <header id="nav">
    <div class="nav-in">
      <a class="brand" href="#top" aria-label="Back to top">Le Duoc Hoang</a>
      <nav class="nav-links" aria-label="Sections">
        <a href="#work" data-sec="work">Work</a>
        <a href="#experience" data-sec="experience">Experience</a>
        <a href="#skills" data-sec="skills">Skills</a>
        <a href="#contact" data-sec="contact">Contact</a>
      </nav>
      <div class="nav-right">
        <a class="btn btn-sm btn-solid" :href="resumeUrl" target="_blank" rel="noopener">Resume</a>
        <button id="menuBtn" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span></button>
      </div>
    </div>
  </header>
  <nav id="mobileMenu" aria-label="Mobile sections">
    <a href="#work">Selected Work</a>
    <a href="#experience">Experience &amp; Education</a>
    <a href="#skills">Skills</a>
    <a href="#contact">Contact</a>
  </nav>
</template>

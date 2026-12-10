<script setup>
import { onMounted } from 'vue'
import SideNavigator from './components/SideNavigator.vue'
import HeroSection from './components/HeroSection.vue'
import WorkSection from './components/WorkSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import CertificatesSection from './components/CertificatesSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import PortfolioOverlays from './components/PortfolioOverlays.vue'
import { initPortfolioInteractions } from './legacy-interactions.js'

onMounted(initPortfolioInteractions)
</script>

<template>
  <SideNavigator />
  <main id="top">
    <HeroSection />
    <WorkSection />
    <ExperienceSection />
    <SkillsSection />
    <CertificatesSection />
    <ContactSection />
  </main>
  <SiteFooter />
  <PortfolioOverlays />
</template>

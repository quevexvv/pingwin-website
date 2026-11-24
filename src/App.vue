<script setup lang="ts">
import SiteHeader from './components/site/SiteHeader.vue'
import AboutSection from './components/site/AboutSection.vue'
import SiteFooter from './components/site/SiteFooter.vue'
import TeamSection from './components/team/TeamSection.vue'
import SkillsSection from './components/team/SkillsSection.vue'
import HeroSection from './components/site/HeroSection.vue'
import MottoSection from './components/site/MottoSection.vue'
</script>

<template>
  <SiteHeader />

  <main>
    <HeroSection />
    <MottoSection />
    <AboutSection />
    <TeamSection />
    <SkillsSection />
  </main>

  <SiteFooter />
</template>
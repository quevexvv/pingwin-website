<script setup lang="ts">
import SiteHeader from './components/site/SiteHeader.vue'
import AboutSection from './components/site/AboutSection.vue'
import SiteFooter from './components/site/SiteFooter.vue'
import TeamSection from './components/team/TeamSection.vue'
import SkillsSection from './components/team/SkillsSection.vue'
</script>

<template>
  <SiteHeader />

  <main>
    <AboutSection />
    <TeamSection />
    <SkillsSection />
  </main>

  <SiteFooter />
</template>
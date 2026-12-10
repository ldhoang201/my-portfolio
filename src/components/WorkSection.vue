<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const expandedProject = ref(null)
const previewOpen = ref(false)
const sampleImage = '/images/project-preview.svg'

const projects = [
  {
    kind: 'Client work',
    dates: 'Jan 2026 — Present',
    title: 'Waste Industry Management — Trust',
    description: 'A web platform for scheduling waste collection and coordinating industrial waste processing. It adds enterprise workflow and management features to support corporate users, operational tracking, and compliance with Japan’s industrial waste management ecosystem.',
    details: [
      'Implemented UI components from design specifications and developed client-side features.',
      'Improved user interaction flows and management tools for corporate users.',
      'Worked with Japanese and Vietnamese teammates on planning and implementation.',
    ],
    role: 'Full-stack Developer',
    links: [{ label: 'arrow-tech.vn', url: 'https://arrow-tech.vn/' }],
  },
  {
    kind: 'Client work',
    dates: 'Oct 2025 — Jan 2026',
    title: 'Dataset Creation Tool',
    description: 'A dataset management tool for preparing machine learning data, with image uploads, annotation, labeling, versioning, export management, and basic analytics.',
    details: [
      'Built UI components and interactive image annotation features.',
      'Developed front-end workflows for dataset management and visualization.',
      'Improved usability across the dataset preparation workflow.',
    ],
    role: 'Full-stack Developer',
    links: [{ label: 'arrow-tech.vn', url: 'https://arrow-tech.vn/' }],
  },
  {
    kind: 'Client work',
    dates: 'Jul 2024 — Sep 2025',
    title: 'Gomi Kyoto',
    description: 'A web platform for residents in Japan to schedule household and industrial waste collection. It connects transportation providers with Japan’s national industrial waste management system, JWNET.',
    details: [
      'Implemented responsive UI from detailed design specifications.',
      'Developed client-side features for collection scheduling and request management.',
      'Joined sprint reviews and requirement discussions with Japanese and Vietnamese teams.',
    ],
    role: 'Full-stack Developer',
    links: [{ label: 'gomi.kyoto.jp', url: 'https://gomi.kyoto.jp/' }],
  },
  {
    kind: 'Personal project',
    dates: 'May 2026 — Present',
    title: 'ParentPal — Build Good Habits Together',
    description: 'ParentPal helps parents nurture children’s independence, responsibility, and goal-setting through everyday tasks, positive rewards, and progress tracking.',
    details: [
      'Assign age-appropriate chores, study tasks, and personal routines; children can submit completed work for parents to review.',
      'Reward completed tasks with points, redeemable rewards, achievement badges, and positive streaks.',
      'Help children set savings goals, track progress, and build life skills through themed challenges.',
    ],
    role: 'Full-stack Developer',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/vn/app/parentpal-%C4%91%E1%BB%93ng-h%C3%A0nh-c%C3%B9ng-con/id6761725974?l=vi' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.v41.parentpal&pcampaignid=web_share' },
    ],
  },
]

function toggleProject(index) {
  expandedProject.value = expandedProject.value === index ? null : index
}

function closePreview() {
  previewOpen.value = false
}

function onKeydown(event) {
  if (event.key === 'Escape') closePreview()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <section id="work">
    <div class="wrap">
      <div class="sec-head">
        <span class="sec-num">01</span>
        <div><h2>Selected Work</h2></div>
        <div class="sec-rule"></div>
        <span class="sec-meta">{{ projects.length }} projects</span>
      </div>

      <article v-for="(project, index) in projects" :key="project.title" class="proj" :class="{ 'is-expanded': expandedProject === index }">
        <div class="proj-copy">
          <div class="proj-meta"><span class="badge">{{ project.kind }}</span><span class="dates">{{ project.dates }}</span></div>
          <h3><button class="proj-title" :aria-expanded="expandedProject === index" @click="toggleProject(index)">{{ project.title }}</button></h3>
          <p class="desc">{{ project.description }}</p>
        </div>
        <button class="project-image" aria-label="View project preview larger" @click="previewOpen = true">
          <img :src="sampleImage" alt="Sample project interface preview" loading="lazy" />
          <span class="project-image-hint">View larger</span>
        </button>
        <Transition name="project-details">
          <div v-if="expandedProject === index" class="proj-expanded">
            <div class="proj-expanded-inner">
              <ul class="points">
                <li v-for="detail in project.details" :key="detail">{{ detail }}</li>
              </ul>
              <div class="project-facts">
                <div><span>Role</span><strong>{{ project.role }}</strong></div>
                <div class="project-fact-links">
                  <span>Link</span>
                  <a v-for="link in project.links" :key="link.url" :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }} ↗</a>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </article>
    </div>

    <Transition name="project-lightbox">
      <div v-if="previewOpen" class="project-lightbox" role="dialog" aria-modal="true" aria-label="Project image preview" @click.self="closePreview">
        <figure class="project-lightbox-content">
          <button class="project-lightbox-close" aria-label="Close image preview" @click="closePreview">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
          </button>
          <img :src="sampleImage" alt="Sample project interface preview, enlarged" />
          <figcaption>Project preview · Sample image</figcaption>
        </figure>
      </div>
    </Transition>
  </section>
</template>

import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/Home.vue'),
    alias: ['/home', '/home-backup'],
  },
  { path: '/join_us', name: 'join', component: () => import('@/pages/JoinUs.vue') },
  { path: '/team', name: 'team', component: () => import('@/pages/Team.vue') },
  { path: '/ticket', name: 'ticket', component: () => import('@/pages/Ticket.vue') },
  { path: '/faq', name: 'faq', component: () => import('@/pages/FAQ.vue') },
  { path: '/zeroFAQ', name: 'faqZero', component: () => import('@/pages/FAQZero.vue') },
  { path: '/terms_', name: 'terms', component: () => import('@/pages/Terms.vue') },
  { path: '/privacy', name: 'privacy', component: () => import('@/pages/Privacy.vue') },
  {
    path: '/positive_discipline',
    name: 'positiveDiscipline',
    component: () => import('@/pages/PositiveDiscipline.vue'),
  },
  { path: '/villagers', name: 'villagers', component: () => import('@/pages/Villagers.vue') },
  { path: '/DogShop', name: 'dogShop', component: () => import('@/pages/DogShop.vue') },
  { path: '/programs', name: 'programs', component: () => import('@/pages/Programs.vue') },
  {
    path: '/programs/:id',
    name: 'programDetail',
    component: () => import('@/pages/ProgramDetail.vue'),
    props: true,
  },
  {
    path: '/program-packages',
    name: 'programPackages',
    component: () => import('@/pages/ProgramPackages.vue'),
    alias: ['/program_packages'],
  },
  {
    path: '/program-packages/:id',
    name: 'programPackageDetail',
    component: () => import('@/pages/ProgramPackageDetail.vue'),
    props: true,
  },
  { path: '/activities', name: 'activities', component: () => import('@/pages/Activities.vue') },
  {
    path: '/activities/:id',
    name: 'activityDetail',
    component: () => import('@/pages/ActivityDetail.vue'),
    props: true,
  },
  { path: '/projects', name: 'projects', component: () => import('@/pages/Projects.vue') },
  {
    path: '/projects/:id',
    name: 'projectDetail',
    component: () => import('@/pages/ProjectDetail.vue'),
    props: true,
  },
  { path: '/podcast', name: 'podcast', component: () => import('@/pages/Podcast.vue') },
  {
    path: '/podcast-albums',
    name: 'podcastAlbums',
    component: () => import('@/pages/PodcastAlbums.vue'),
  },
  {
    path: '/podcast-albums/:id',
    name: 'podcastAlbumDetail',
    component: () => import('@/pages/PodcastAlbumDetail.vue'),
    props: true,
  },
  { path: '/podcasts', name: 'podcasts', component: () => import('@/pages/Podcasts.vue') },
  { path: '/merchandises', name: 'merchandises', component: () => import('@/pages/Merchandises.vue') },
  {
    path: '/merchandises/:id',
    name: 'merchandiseDetail',
    component: () => import('@/pages/MerchandiseDetail.vue'),
    props: true,
  },
  { path: '/blog', name: 'blog', component: () => import('@/pages/Blog.vue') },
  {
    path: '/posts/:id',
    name: 'postDetail',
    component: () => import('@/pages/PostDetail.vue'),
    props: true,
  },
  { path: '/creators', name: 'creators', component: () => import('@/pages/Creators.vue') },
  {
    path: '/creators/:id',
    name: 'creatorDetail',
    component: () => import('@/pages/CreatorDetail.vue'),
    props: true,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: () => import('@/pages/NotFound.vue'),
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

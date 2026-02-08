<template>
  <div>
    <hero
      v-bind:author="author"
      v-bind:subtitle="hero.subtitle"
      v-bind:description="hero.description"
      v-bind:navigation="navigation"
    />
    <page-content>
      <section-container>
        <section-header>
          <main-title>Featured Posts</main-title>
          <section-link to="/blog"><button-text>View all posts</button-text><i class="fas fa-arrow-right"></i></section-link>
        </section-header>
        <blog-grid>
          <blog-card v-for="(post, index) in blogPosts.featured" :key="'blog-' + index">
            <blog-card-inner>
              <div>
                <blog-tag-row>
                  <blog-tag v-for="(tag, ti) in post.tags" :key="'tag-' + ti">{{tag}}</blog-tag>
                </blog-tag-row>
                <blog-title>{{post.title}}</blog-title>
                <paragraph size="s">{{post.summary}}</paragraph>
              </div>
              <blog-date>{{formatDate(post.date)}}</blog-date>
            </blog-card-inner>
          </blog-card>
        </blog-grid>
      </section-container>

      <section-container>
        <section-header>
          <main-title>Featured Projects</main-title>
          <section-link to="/projects"><button-text>View all projects</button-text><i class="fas fa-arrow-right"></i></section-link>
        </section-header>
        <project-grid>
          <project-card v-for="(product, index) in products.minor" :key="'project-' + index">
            <project-card-inner>
              <div>
                <project-title>{{product.name}}</project-title>
                <paragraph size="s">{{product.description}}</paragraph>
              </div>
              <project-link v-bind:href="product.link.url" target="_blank">
                <button-text>{{product.link.name}}</button-text><i class="fas fa-arrow-right"></i>
              </project-link>
            </project-card-inner>
          </project-card>
        </project-grid>
      </section-container>

      <about-section>
        <about-inner>
          <main-title>{{aboutMe.heading}}</main-title>
          <paragraph>{{aboutMe.text}}</paragraph>
          <about-link to="/other"><button-text>{{aboutMe.otherLinkText}}</button-text><i class="fas fa-arrow-right"></i></about-link>
        </about-inner>
      </about-section>
    </page-content>
  </div>
</template>

<script>
import styled from 'vue-styled-components'
import Hero from '../components/Hero.vue'
import { MainTitle, Paragraph, ButtonText } from '../components/styles/Text.ts'
import baseData from '../data/fixtures.ts'

const PageContent = styled.div`
  margin-top: -60px;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    margin-top: -48px;
  }
`

const SectionContainer = styled.div`
  width: ${({theme}) => theme.screen.width.desktop}px;
  margin: 0 auto 64px auto;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    width: ${({theme}) => theme.screen.width.tablet}px;
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    width: ${({theme}) => theme.screen.width.mobile}px;
  }
`

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding: 0 4px;
`

const SectionLink = styled('router-link')`
  font-size: 0.7rem;
  letter-spacing: 0.75px;
  text-transform: uppercase;
  font-weight: 600;
  color: ${({theme}) => theme.color.link};
  text-decoration: none;
  transition: 0.2s opacity ease-out;
  &:hover {
    opacity: 0.7;
  }
`

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    grid-template-columns: 1fr;
  }
`

const BlogCard = styled.div`
  background: ${({theme}) => theme.card.background};
  box-shadow: ${({theme}) => theme.card.boxShadow};
  border-radius: 16px;
  overflow: hidden;
`

const BlogCardInner = styled.div`
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 180px;
`

const BlogTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0 0 12px 0;
`

const BlogTagRow = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
`

const BlogTag = styled.span`
  font-size: 0.65rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 12px;
  background: ${({theme}) => theme.card.button.background};
  box-shadow: ${({theme}) => theme.card.button.boxShadow.secondary};
  opacity: 0.8;
`

const BlogDate = styled.span`
  font-size: 0.75rem;
  opacity: 0.5;
  margin-top: 16px;
`

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    grid-template-columns: 1fr;
  }
`

const ProjectCard = styled.div`
  background: ${({theme}) => theme.card.background};
  box-shadow: ${({theme}) => theme.card.boxShadow};
  border-radius: 16px;
  overflow: hidden;
`

const ProjectCardInner = styled.div`
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 140px;
`

const ProjectTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0 0 8px 0;
`

const ProjectLink = styled.a`
  display: block;
  width: fit-content;
  font-size: 0.7rem;
  letter-spacing: 0.75px;
  text-transform: uppercase;
  font-weight: 600;
  margin-top: 16px;
  color: ${({theme}) => theme.color.text};
  transition: 0.3s all ease-out;
  &:hover {
    transform: translateX(2px);
    transition: 0.2s all ease-out;
  }
`

const AboutSection = styled.div`
  width: ${({theme}) => theme.screen.width.desktop}px;
  margin: 0 auto 64px auto;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    width: ${({theme}) => theme.screen.width.tablet}px;
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    width: ${({theme}) => theme.screen.width.mobile}px;
  }
`

const AboutInner = styled.div`
  background: ${({theme}) => theme.card.background};
  box-shadow: ${({theme}) => theme.card.boxShadow};
  border-radius: 16px;
  padding: 36px 40px;
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    padding: 28px 24px;
  }
`

const AboutLink = styled('router-link')`
  display: inline-block;
  margin-top: 16px;
  font-size: 0.7rem;
  letter-spacing: 0.75px;
  text-transform: uppercase;
  font-weight: 600;
  color: ${({theme}) => theme.color.link};
  text-decoration: none;
  transition: 0.2s opacity ease-out;
  &:hover {
    opacity: 0.7;
  }
`

export default {
  components: {
    Hero,
    PageContent,
    SectionContainer,
    SectionHeader,
    SectionLink,
    MainTitle,
    Paragraph,
    ButtonText,
    BlogGrid,
    BlogCard,
    BlogCardInner,
    BlogTitle,
    BlogTagRow,
    BlogTag,
    BlogDate,
    ProjectGrid,
    ProjectCard,
    ProjectCardInner,
    ProjectTitle,
    ProjectLink,
    AboutSection,
    AboutInner,
    AboutLink,
  },
  data: () => ({
    ...baseData,
  }),
  methods: {
    formatDate(dateStr) {
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    }
  }
}
</script>

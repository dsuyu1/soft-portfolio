<template>
  <div>
    <page-header>
      <header-inner>
        <back-link to="/"><i class="fas fa-arrow-left"></i><button-text>Home</button-text></back-link>
        <main-title>Blog</main-title>
        <paragraph>Thoughts on engineering, design, and building products.</paragraph>
      </header-inner>
    </page-header>
    <page-content>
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
    </page-content>
  </div>
</template>

<script>
import styled from 'vue-styled-components'
import { MainTitle, Paragraph, ButtonText } from '../components/styles/Text.ts'
import baseData from '../data/fixtures.ts'

const PageHeader = styled.div`
  padding: 120px 0 60px 0;
  min-width: ${({theme}) => theme.screen.width.mobile}px;
`

const HeaderInner = styled.div`
  max-width: ${({theme}) => theme.screen.width.desktop}px;
  margin: auto;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    width: ${({theme}) => theme.screen.width.tablet}px;
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    width: ${({theme}) => theme.screen.width.mobile}px;
    padding: 0 ${({theme}) => theme.screen.padding.mobile}px;
    box-sizing: border-box;
  }
`

const BackLink = styled('router-link')`
  font-size: 0.7rem;
  letter-spacing: 0.75px;
  text-transform: uppercase;
  font-weight: 600;
  color: ${({theme}) => theme.color.link};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 24px;
  transition: 0.2s opacity ease-out;
  &:hover {
    opacity: 0.7;
  }
`

const PageContent = styled.div`
  max-width: ${({theme}) => theme.screen.width.desktop}px;
  margin: 0 auto 80px auto;
  @media screen and (max-width: ${({theme}) => theme.screen.width.desktop}px) {
    width: ${({theme}) => theme.screen.width.tablet}px;
  }
  @media screen and (max-width: ${({theme}) => theme.screen.width.tablet}px) {
    width: ${({theme}) => theme.screen.width.mobile}px;
  }
`

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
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

export default {
  components: {
    PageHeader,
    HeaderInner,
    BackLink,
    PageContent,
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

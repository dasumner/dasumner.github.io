import React from "react"
import { Link } from "gatsby"
import { Helmet } from "react-helmet"
import "../styles/global.css"

const SITE = "https://dasumner.github.io"

const PostLayout = ({ post, children }) => (
  <>
    <Helmet htmlAttributes={{ lang: "en" }}>
      <title>{`${post.title} | David Sumner`}</title>
      <meta name="description" content={post.summary} />
      <link rel="canonical" href={`${SITE}${post.slug}`} />
      <meta property="og:type" content="article" />
      <meta property="og:site_name" content="David Sumner" />
      <meta property="og:url" content={`${SITE}${post.slug}`} />
      <meta property="og:title" content={post.title} />
      <meta property="og:description" content={post.summary} />
      <meta property="og:image" content={`${SITE}/og-image.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Fira+Code:wght@400;500;600&display=swap" rel="stylesheet" />
    </Helmet>

    <header className="post-nav">
      <Link to="/" className="nav-logo" aria-label="David Sumner, home">
        <span className="logo-text">DAVID</span>
        <span className="logo-subtitle">SUMNER</span>
      </Link>
      <Link to="/#writing" className="post-back">All writing</Link>
    </header>

    <main>
      <article className="post">
        <h1>{post.title}</h1>
        <p className="post-meta">Dave Sumner, {post.date}</p>
        {children}
      </article>
    </main>
  </>
)

export default PostLayout

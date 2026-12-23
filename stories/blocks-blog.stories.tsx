import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArticleHeader, ArticleLayout, ArticleRows, ArticleTable, AuthorBox, BlogTabs, EndCta, FeaturedArticle, InlineCta, PageIntro, ReadingProgress, RelatedArticles, ShareLinks, StickyEnquiryBar, Takeaways } from "../components"
import { link, page, picture, posts } from "./sample"

const meta = { title: "Blocks/Blog", tags: ["!autodocs"], parameters: { layout: "fullscreen" }, decorators: [page] } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const tabs = ["All", "Enquiry guides", "Metals", "Trade and shipping"].map(link)
const share = ["Copy link", "WhatsApp", "LinkedIn"].map(link)
export const Index: Story = {
  name: "Article list",
  render: () => <><PageIntro title="Buying Guides" lead="Practical notes on product requirements and trade enquiries." /><BlogTabs tabs={tabs} current="All" /><FeaturedArticle post={posts[0]} /><ArticleRows posts={posts.slice(1)} /></>,
}
export const Article: Story = {
  render: () => (
    <>
      <ReadingProgress value={0.3} />
      <ArticleHeader category="Trade and shipping" title="FOB, CFR or CIF: which shipping term to name in your enquiry" lead="The shipping term decides who arranges freight and insurance." author={link("Yi Quan Trading")} meta={["Published 28 Nov 2026", "2 min read"]} image={picture("Container port", 1200, 800)} caption="Illustrative image of a port." />
      <ArticleLayout contents={["Quick comparison", "Example enquiry"].map(link)} share={share}>
        <Takeaways items={["FOB: the buyer arranges the sea freight.", "CFR: the seller pays freight.", "CIF: CFR plus insurance arranged by the seller."]} />
        <h2>Quick comparison</h2>
        <ArticleTable label="Shipping terms" head={["Item", "FOB", "CFR", "CIF"]} rows={[["Port named", "Loading", "Destination", "Destination"], ["Sea freight", "Buyer", "Seller", "Seller"]]} />
        <InlineCta text="Have your details ready?" link={link("Send an enquiry")} />
        <h2>Example enquiry</h2>
        <blockquote><p>Please quote for A7 aluminium ingots, 100 metric tons, CIF Tanjung Priok.</p></blockquote>
        <ShareLinks links={share} className="blog-share-end" />
        <AuthorBox name="YI QUAN TRADING ENTERPRISE PTE. LTD." text="Singapore-incorporated commodity trader since 2013." link={link("Follow us on LinkedIn")} />
      </ArticleLayout>
      <EndCta title="Ready to send your enquiry?" text="Tell us the product, specification, quantity and destination." action={link("Send an enquiry")} chat={link("Chat on WhatsApp")} />
      <RelatedArticles posts={posts.slice(1)} />
      <StickyEnquiryBar action={link("Send an enquiry")} chat={link("WhatsApp")} />
    </>
  ),
}

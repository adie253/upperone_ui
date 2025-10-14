import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import { LinkedInLogoIcon } from '@radix-ui/react-icons';

export const metadata = {
  // Define your metadata here
  // For more information on metadata API, see: https://nextjs.org/docs/app/building-your-application/optimizing/metadata
}

const banner = <Banner storageKey="some-key">UpperOne is still in development!</Banner>
const navbar = (
  <Navbar
    logo={<b> 
      UpperOne UI
    </b>}
    logoLink="https://portfolio-ax-gray.vercel.app/"
    projectLink='https://github.com/adie253/upperone_ui'
    chatLink='https://discord.gg/WGtwEHhJ'
  // chatIcon='<LinkedInLogoIcon />'
  // ... Your additional navbar options
  />
)
const footer = <Footer>Copyright{new Date().getFullYear()} © 2025 adie253.</Footer>

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      // Not required, but good for SEO
      lang="en"
      // Required to be set
      dir="ltr"
      // Suggested by `next-themes` package https://github.com/pacocoursey/next-themes#with-app
      suppressHydrationWarning
    >
      <Head
      // ... Your additional head options
      >
        {/* Your additional tags should be passed as `children` of `<Head>` element */}
      </Head>
      <body>
        <Layout
          banner={banner}
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/adie253/upperone_ui"
          footer={footer}
          feedback={{content:null,}}
        // ... Your additional layout options
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
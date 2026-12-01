import { useEffect } from 'react'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Intro from './sections/Intro'
import Portfolio from './sections/Portfolio'
import DetailPage from './pages/DetailPage'
import { useRoute } from './hooks/useRoute'

export default function App() {
  const route = useRoute()

  // Halaman detail selalu dibuka dari atas
  useEffect(() => {
    if (route) window.scrollTo(0, 0)
  }, [route?.section, route?.slug]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <Header />
      {route ? (
        <DetailPage section={route.section} slug={route.slug} />
      ) : (
        <main>
          <Intro />
          <Portfolio />
        </main>
      )}
      <Footer />
    </>
  )
}

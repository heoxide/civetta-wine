import { useState } from 'react'
import Hero from '../components/Hero'
import Story from '../components/Story'
import FeaturedProducts from '../components/FeaturedProducts'
import Categories from '../components/Categories'
import Products from '../components/Products'
import ValueBar from '../components/ValueBar'

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all')

  return (
    <>
      <Hero />
      <Story />
      <FeaturedProducts />
      <Categories activeCategory={activeCategory} onSelect={setActiveCategory} />
      <Products filter={activeCategory} />
      <ValueBar />
    </>
  )
}

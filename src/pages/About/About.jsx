import { useNavigate } from 'react-router-dom'
import './About.css'

function About() {

  const navigate = useNavigate();

  function handleButton() {
    return navigate('/');
  }

  return (
    <main>
      <h1 className='page-title'>About</h1>
      <p className='description'>A demo is the shortened form of the word “demonstration.” It means a trial version or sample of a digital product (software, game, music, etc.). Demos are usually spread among users who might be interested in trying the product, for them to test it before buying, and also with the advertising purpose. 
        Besides, a demo serves as the presentation and is an integral part of the product marketing process. As we know, digital marketing is focused on high-level conversion. Marketers create special product demos that can be presented in different formats. But the main idea of each demo is to get the purchase done or close the deal.
        Let’s take a closer look at SaaS demos because SaaS products are in demand, and the number of SaaS offers is growing fast day by day.
      </p>
      <button onClick={handleButton} className='btn btn-primary useNavigation'>Go To Home</button>
    </main>
  )
}

export default About

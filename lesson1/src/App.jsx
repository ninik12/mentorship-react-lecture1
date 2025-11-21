
import './App.css'
import ButtonCard from './components/ButtonCard';
import AnimalCard from './components/CardBox';
import HeaderComponent from './components/HeaderComponent';

function App() {

  const userName = 'anna';
  const userNames = ['nini', 'eka', 'beqa', 'mariami'];


  const animalCard = [
    {
      id: 1,
      title: "title1",
      desc: "description 1",
      img: "https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg"
    },
    {
      id: 2,
      title: "title2",
      desc: "description2",
      img: "https://thumbs.dreamstime.com/b/wildflowers-blooming-sunset-nature-scenery-wildflowers-blooming-sunset-nature-scenery-388164189.jpg"
    },
    {
      id: 3,
      title: "title3",
      desc: "description3",
      img: "https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg?cs=srgb&dl=pexels-pixabay-326055.jpg&fm=jpg"
    }
  ]



  return (
    <>
    <HeaderComponent />
    <ButtonCard text={'submit 1'} bg={'red'} isRounded={true} size={'lg'} />
    <ButtonCard text={'submit 2'} bg={'yellow'} />
      <div>
        <h1 className='title'>hello</h1>
      </div>
      <div>
        <h2>how are you {userName}</h2>
        <ul>
          {userNames.map((userName, index) => (
            <li key={index}>{userName}</li>  //listebis renderi
          ))}
        </ul>


        {/* <AnimalCard
          title='title 1'
          desc="description 1"
          img="https://img.freepik.com/premium-photo/close-up-bird-perching-branch_1048944-2538702.jpg?semt=ais_hybrid&w=740&q=80"
        />
        <AnimalCard
          img={'https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630'}
          title='title 2'
          desc='description 2'
        />
        <AnimalCard /> */}

        {animalCard.map((item) => (
          <AnimalCard
            key={item.id}
            title={item.title}
            desc={item.desc}
            img={item.img} />
        ))}
      </div>
    </>
  )
}

export default App

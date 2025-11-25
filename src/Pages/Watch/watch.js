import { useState, useEffect } from 'react';
import { useSearchParams } from "react-router-dom";
import Header from '../../components/Header';
import Banner from '../../components/Banner';
import Container from '../../components/Container';
import { Footer } from '../../components/Footer';



function Watch() {
  const [searchParams] = useSearchParams();
  const [busca, setBusca] = useState('');

  useEffect(() => {
    const termoDaUrl = searchParams.get("q");
    
    if (termoDaUrl) {
      setBusca(termoDaUrl);
    }
  }, [searchParams]);
  
  return (
    <>
      <Header aoBuscar={setBusca} />
      <Banner />
      <Container busca={busca}/>
      <Footer />
    </>
  );
}

export default Watch;

import React from 'react';
import '../App.css';

const redes = [
  { nombre: 'Facebook', url: 'https://facebook.com', img: '/img/facebook.png', alt: 'Facebook' },
  { nombre: 'Twitter', url: 'https://twitter.com', img: '/img/Twitter.png', alt: 'Twitter' },
  { nombre: 'Instagram', url: 'https://instagram.com', img: '/img/instagram.png', alt: 'Instagram' },
  { nombre: 'LinkedIn', url: 'https://linkedin.com', img: '/img/linkedIn.png', alt: 'LinkedIn' },
];

const MenuRedes = () => {
  return (
    <nav className="d-flex justify-content-center gap-4 p-3 ">
      {redes.map((red) => (
        <a key={red.nombre} href={red.url} target="_blank" rel="noopener noreferrer">
          <img src={red.img} alt={red.alt} className="icono-red" />
        </a>
      ))}
    </nav>
  );
};

export default MenuRedes;

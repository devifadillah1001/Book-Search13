import React from 'react';

const allBooks = [
  { id: 1, title: "Menguasai Pemrograman Berorientasi Objek", author: "Ade Rahmat Iskandar", publisher: "Informatika 2020", image: "buku1.jpg" },
  { id: 2, title: "Dasar Pemrograman Python 3", author: "Abdul Kadir", publisher: "Andi Publisher 2018", image: "buku2.jpg" },
  { id: 3, title: "Sistem Basis Data Dan Sql", author: "Didik Setiyadi", publisher: "Mitra Wacana Media 2020", image: "buku3.jpg" },
  { id: 4, title: "Dasar-Dasar Pemrograman dengan .NET", author: "Ade Rahmat Iskandar", publisher: "Informatika 2019", image: "buku4.png" },
  { id: 5, title: "Metodologi Pengembangan Sistem Informasi", author: "Samiaji Sarosa", publisher: "Media Jaya", image: "buku5.jpg" },
];

const popularBooks = allBooks.slice(0, 3);

const Catalog = () => {
  return (
    <div className="container my-5">
      <div className="mb-4">
        <input type="radio" id="title" name="filter" defaultChecked />
        <label htmlFor="title" className="ms-2 text-secondary small">Title</label>
      </div>
      
      <div className="mb-5">
        <h4 className="fw-bold mb-3 text-dark text-opacity-75">Popular</h4>
        <hr className="mb-4 text-muted" />
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {popularBooks.map((book) => (
            <div className="col" key={book.id}>
              <div className="card h-100 text-center border-light shadow-sm p-3">
                <div className="d-flex justify-content-center align-items-center" style={{ height: "200px" }}>
                  <img 
                    src={`/${book.image}`} 
                    alt={book.title} 
                    className="img-fluid rounded" 
                    style={{ maxHeight: "100%", maxWidth: "150px", objectFit: "contain" }}
                  />
                </div>
                <div className="card-body d-flex flex-column justify-content-between px-2 pt-3 pb-0">
                  <div>
                    <h6 className="card-title fw-semibold text-dark mb-1 small">{book.title}</h6>
                    <p className="card-text text-secondary mb-1" style={{ fontSize: '0.8rem' }}>{book.author}</p>
                  </div>
                  <p className="text-muted mt-2 mb-0" style={{ fontSize: '0.75rem' }}>{book.publisher}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="fw-bold mb-3 text-dark text-opacity-75">Our Books</h4>
        <hr className="mb-4 text-muted" />
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {allBooks.map((book) => (
            <div className="col" key={book.id}>
              <div className="card h-100 text-center border-light shadow-sm p-3">
                <div className="d-flex justify-content-center align-items-center" style={{ height: "200px" }}>
                  <img 
                    src={`/${book.image}`} 
                    alt={book.title} 
                    className="img-fluid rounded" 
                    style={{ maxHeight: "100%", maxWidth: "150px", objectFit: "contain" }}
                  />
                </div>
                <div className="card-body d-flex flex-column justify-content-between px-2 pt-3 pb-0">
                  <div>
                    <h6 className="card-title fw-semibold text-dark mb-1 small">{book.title}</h6>
                    <p className="card-text text-secondary mb-1" style={{ fontSize: '0.8rem' }}>{book.author}</p>
                  </div>
                  <p className="text-muted mt-2 mb-0" style={{ fontSize: '0.75rem' }}>{book.publisher}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Catalog;
const products = [
  {
    name: 'Biotin Gummy Vitamins',
    description: 'Biotin gummies for thicker hair, stronger nails, better skin, and more energy.',
    flavor: 'Wild cherry flavor',
    serving: '1 gummy',
    total: '30 servings',
    price: '$16',
    image: 'https://cloudinary.forhims.com/image/upload/f_auto/q_auto/v1730413906/cms/hims/products/hair-loss/biotin-gummies/biotin-gummies-product-1_1.png',
    reviews: '(53)'
  },
  {
    name: 'Sleep Gummy Vitamins',
    description: 'Melatonin gummies to help with restless nights so you can get to sleep and wake up feeling refreshed.',
    flavor: 'Moonlit pomegranate flavor',
    serving: '2 gummies',
    total: '30 servings',
    price: '$19',
    image: 'https://cloudinary.forhims.com/image/upload/f_auto/q_auto/v1764787598/cms/products/hims-and-hers/supplements/sleep-gummies/HH-Sup-Sleep-Gummies.png',
    reviews: '(58)',
  },
  {
    name: 'Collagen Protein Powder',
    description: 'Complete collagen support for your skin, hair, nails, bones, and joints.',
    flavor: '100% grass fed',
    serving: '1 scoop',
    total: '30 servings',
    price: '$27',
    image: 'https://i5.walmartimages.com/seo/Hims-Hers-Collagen-Peptide-Protein-Powder-Unflavored-10-5-oz_7ed97707-6a9a-4825-a29b-fd80cf06bdd1.518c186adf006e23609f419b2d908cea.jpeg',
    reviews: '(47)',
  },
];

function ProductCard({ product }) {
  return (
    <article className="card">
      <div className="image-area"><img src={product.image} alt={product.name} /></div>
      <div className="card-content">
        <h2>{product.name}</h2>
        <div className="rating" aria-label="5 out of 5 stars">★★★★★ {product.reviews && <span className="reviews">{product.reviews}</span>}</div>
        <p className="description">{product.description}</p>
        <div className="pills"><span>{product.flavor}</span><span>Gluten free</span></div>
        <dl>
          <div><dt>Serving Size</dt><dd>{product.serving}</dd></div>
          <div><dt>Total Servings</dt><dd>{product.total}</dd></div>
          <div><dt>Affordability</dt><dd>$5.5</dd></div>
        </dl>
        <button>Buy now - {product.price}</button>
      </div>
    </article>
  );
}

export default function Main() {
  return <main><section className="cards">{products.map((product) => <ProductCard key={product.name} product={product} />)}</section></main>;
}

import { PricingOption, type Item } from '../types';

type Props = {
  item: Item;
};

export default function ContentCard({ item }: Props) {
  const priceLabel =
    item.pricingOption === PricingOption.PAID
      ? `$${item.price.toFixed(2)}`
      : item.pricingOption === PricingOption.FREE
        ? 'FREE'
        : 'View Only';

  return (
    <article className="card">
      <img src={item.imagePath} alt={item.title} loading="lazy" />
      <div className="meta">
        <div className="meta-left">
          <div className="title" title={item.title}>
            {item.title}
          </div>
          <div className="user">{item.creator}</div>
        </div>
        <div className={`price ${priceLabel === 'FREE' ? 'free' : ''}`}>
          {priceLabel}
        </div>
      </div>
    </article>
  );
}

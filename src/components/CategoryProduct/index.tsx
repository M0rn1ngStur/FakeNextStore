import { Product } from '@/api/productApi'
import { Card, StyledImage, ProductInfo, ProductTitle, Price } from './styles'
import Button from '@/components/Button'

type Props = {
  product: Product
  addToCart: (product: Product) => void
}

const CategoryProduct = ({ product, addToCart }: Props) => {
  return (
    <Card key={product.id}>
      <StyledImage src={product.image} alt={product.title} width={200} height={200} />
      <ProductInfo>
        <ProductTitle>{product.title}</ProductTitle>
        <Price>${product.price.toLocaleString('en', { minimumFractionDigits: 2 })}</Price>
        <Button onClick={() => addToCart(product)} fullwidth={true}>
          Add to Cart
        </Button>
      </ProductInfo>
    </Card>
  )
}

export default CategoryProduct

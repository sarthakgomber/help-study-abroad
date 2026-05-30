'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import {
  Box, Typography, Grid, Card, CardContent, Button, CircularProgress,
  Chip, Rating, Divider, ImageList, ImageListItem, LinearProgress,
} from '@mui/material';
import { ArrowBack, LocalShipping, Shield, Assignment } from '@mui/icons-material';
import { Product } from '@/types';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://dummyjson.com/products/${id}`).then((r) => {
      setProduct(r.data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}><CircularProgress /></Box>;
  if (!product) return <Typography>Product not found</Typography>;

  const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);

  return (
    <Box>
      <Button startIcon={<ArrowBack />} onClick={() => router.push('/products')} sx={{ mb: 3 }}>
        Back to Products
      </Button>

      <Grid container spacing={3}>
        {/* Images */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Card>
            <Box
              component="img"
              src={product.images?.[activeImg] || product.thumbnail}
              alt={product.title}
              sx={{ width: '100%', height: 320, objectFit: 'contain', p: 2 }}
            />
            {product.images?.length > 1 && (
              <Box sx={{ px: 2, pb: 2 }}>
                <ImageList cols={4} gap={8}>
                  {product.images.map((img, i) => (
                    <ImageListItem
                      key={i}
                      onClick={() => setActiveImg(i)}
                      sx={{
                        cursor: 'pointer',
                        border: i === activeImg ? '2px solid' : '2px solid transparent',
                        borderColor: i === activeImg ? 'primary.main' : 'transparent',
                        borderRadius: 1,
                        overflow: 'hidden',
                      }}
                    >
                      <img src={img} alt="" style={{ height: 64, objectFit: 'cover' }} />
                    </ImageListItem>
                  ))}
                </ImageList>
              </Box>
            )}
          </Card>
        </Grid>

        {/* Details */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Chip label={product.category} color="primary" variant="outlined" size="small" sx={{ mb: 1, textTransform: 'capitalize' }} />
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1  }}>{product.title}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Rating value={product.rating} readOnly precision={0.5} />
                <Typography variant="body2" color="text.secondary">({product.rating}/5)</Typography>
                <Chip label={`Stock: ${product.stock}`} size="small" color={product.stock > 10 ? 'success' : 'warning'} />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 2 }}>
                <Typography variant="h4" color="primary" sx={{ fontWeight: 800 }}>${discountedPrice}</Typography>
                <Typography variant="h6" color="text.secondary" sx={{ textDecoration: 'line-through' }}>${product.price}</Typography>
                <Chip label={`-${product.discountPercentage}%`} color="error" size="small" />
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{product.description}</Typography>

              {product.tags && (
                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                  {product.tags.map((tag) => (
                    <Chip key={tag} label={tag} size="small" variant="outlined" />
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Product Info</Typography>
              <Divider sx={{ mb: 2 }} />
              {[
                { icon: <LocalShipping fontSize="small" />, label: 'Shipping', value: product.shippingInformation },
                { icon: <Shield fontSize="small" />, label: 'Warranty', value: product.warrantyInformation },
                { icon: <Assignment fontSize="small" />, label: 'Return Policy', value: product.returnPolicy },
              ].filter((i) => i.value).map((item) => (
                <Box key={item.label} sx={{ display: 'flex', gap: 1.5, mb: 1.5 }}>
                  <Box sx={{ color: 'primary.main', mt: 0.3 }}>{item.icon}</Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                    <Typography variant="body2">{item.value}</Typography>
                  </Box>
                </Box>
              ))}

              <Divider sx={{ my: 2 }} />
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Rating breakdown</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Rating value={product.rating} readOnly precision={0.5} size="small" />
                <LinearProgress
                  variant="determinate"
                  value={(product.rating / 5) * 100}
                  sx={{ flex: 1, height: 8, borderRadius: 4 }}
                />
                <Typography variant="body2" sx={{ fontWeight: 700 }}>{product.rating}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

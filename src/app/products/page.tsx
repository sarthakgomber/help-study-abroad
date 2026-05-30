'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  Box, Typography, TextField, Grid, Card, CardContent, CardMedia,
  CardActions, Button, Chip, Rating, Select, MenuItem, FormControl,
  InputLabel, InputAdornment, CircularProgress, Alert, Pagination,
  Skeleton,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { useProductsStore } from '@/store';
import { Product } from '@/types';
import React from 'react';

// React.memo prevents re-render when parent state changes but product hasn't
const ProductCard = React.memo(({ product }: { product: Product }) => (
  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <CardMedia
      component="img"
      height="180"
      image={product.thumbnail}
      alt={product.title}
      sx={{ objectFit: 'cover' }}
    />
    <CardContent sx={{ flex: 1 }}>
      <Chip label={product.category} size="small" variant="outlined" color="primary" sx={{ mb: 1, textTransform: 'capitalize' }} />
      <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5, lineHeight: 1.3  }}>
        {product.title}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
        <Rating value={product.rating} readOnly precision={0.5} size="small" />
        <Typography variant="caption" color="text.secondary">({product.rating})</Typography>
      </Box>
      <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>${product.price}</Typography>
    </CardContent>
    <CardActions>
      <Button size="small" component={Link} href={`/products/${product.id}`} variant="outlined" fullWidth>
        View Details
      </Button>
    </CardActions>
  </Card>
));
ProductCard.displayName = 'ProductCard';

const ProductSkeleton = () => (
  <Card>
    <Skeleton variant="rectangular" height={180} />
    <CardContent>
      <Skeleton width="60%" height={20} />
      <Skeleton width="80%" height={24} sx={{ mt: 1 }} />
      <Skeleton width="40%" height={20} sx={{ mt: 1 }} />
    </CardContent>
  </Card>
);

export default function ProductsPage() {
  const { products, total, loading, error, categories, fetchProducts, fetchCategories } = useProductsStore();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [category, setCategory] = useState('');
  const LIMIT = 12;

  const load = useCallback(() => {
    fetchProducts(LIMIT, (page - 1) * LIMIT, search, category);
  }, [fetchProducts, page, search, category]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  useEffect(() => {
    const t = setTimeout(() => { setSearch(searchInput); setPage(1); }, 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  // useMemo: totalPages doesn't need recalculating unless total/LIMIT changes
  const totalPages = useMemo(() => Math.ceil(total / LIMIT), [total]);

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>Products</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Browse and filter products</Typography>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ pb: '12px !important' }}>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            <TextField
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              size="small"
              sx={{ width: { xs: '100%', sm: 280 } }}
              slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search /></InputAdornment> } }}
            />
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Category</InputLabel>
              <Select value={category} label="Category" onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
                <MenuItem value="">All Categories</MenuItem>
                {categories.map((c) => (
                  <MenuItem key={c} value={c} sx={{ textTransform: 'capitalize' }}>{c.replace(/-/g, ' ')}</MenuItem>
                ))}
              </Select>
            </FormControl>
            {(search || category) && (
              <Button size="small" onClick={() => { setSearchInput(''); setSearch(''); setCategory(''); setPage(1); }}>
                Clear
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={2.5}>
        {loading
          ? Array.from({ length: LIMIT }).map((_, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={i}><ProductSkeleton /></Grid>
            ))
          : products.map((p) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={p.id}>
                <ProductCard product={p} />
              </Grid>
            ))}
      </Grid>

      {!loading && totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination count={totalPages} page={page} onChange={(_, p) => setPage(p)} color="primary" size="large" />
        </Box>
      )}
    </Box>
  );
}

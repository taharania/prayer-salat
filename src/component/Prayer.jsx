import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Image1 from '../assets/image1.jpg';

export default function MediaCard({name, time, image}) {
  return (
    <Card sx={{ width: "14vw" }}>
      <CardMedia
        sx={{ height: 140 }}
        image={image}
        title="salat sobh"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {name}
        </Typography>
        <Typography variant="h4" sx={{ color: 'text.secondary' }}>
          {time}
        </Typography>
      </CardContent>
     
    </Card>
  );
}

// components/ImageCard.tsx

import React from "react";
import { Card, Image, Stack, Text, Button } from "@mantine/core";
import "./ImageCard.css";

export interface ImageItem {
  image: string;
  author: string;
  memberStatus: string;
  date: string;
  filename: string;
  imageMessage: string;
  authorEmail: string;
  imageSource: string;
  authorStatus: string | null;
}

interface Props {
  img: ImageItem;
  idx: number;
  onClick: (index: number) => void;
}

const getImageSrc = (src: string) => {
  // If the image is HTTP, use the proxy server to fetch it securely over HTTPS
  if (src.startsWith("http://")) {
    return `https://scrapped-images-bonus-backend.vercel.app/api/image-proxy?url=${encodeURIComponent(
      src
    )}`;
  }
  return src; // If it's already HTTPS, return it as is
};

const ImageCard: React.FC<Props> = ({ img, idx, onClick }) => {
  return (
    <Card
      withBorder
      padding="sm"
      onClick={() => onClick(idx)}
      className="clickable-card"
    >
      <Card.Section>
        <Image
          src={getImageSrc(img.image)}
          height={200}
          alt={`img-${idx}`}
          fit="cover"
        />
      </Card.Section>

      <Stack mt="sm">
        <Text size="sm">
          <strong>Author:</strong> {img.author}
        </Text>
        {img.authorStatus && (
          <Text size="sm">
            <strong>Author Status:</strong> {img.authorStatus}
          </Text>
        )}
        <Text size="sm">
          <strong>Date:</strong> {img.date}
        </Text>
        <Text size="sm">
          <strong>Email:</strong> {img.authorEmail}
        </Text>
        <Text size="sm">
          <strong>Source:</strong> {img.imageSource}
        </Text>
        
        <Text size="xs" color="dimmed">
          Filename: {img.filename}
        </Text>
        {/* Button to open the original image */}
        <Button
          component="a"
          href={img.image}
          target="_blank"
          rel="noopener noreferrer"
          variant="light"
          size="xs"
        >
          View Original
        </Button>
      </Stack>
    </Card>
  );
};

export default React.memo(ImageCard);

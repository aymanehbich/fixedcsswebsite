// ImageGallery.tsx

import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  Center,
  Loader,
  Title,
  Tabs,
  SimpleGrid,
  Pagination,
  Group,
  Text,
} from "@mantine/core";
import {
  IconPhoto,
  IconMessageCircle,
  IconSettings,
  IconAlertCircle,
} from "@tabler/icons-react";
import ImageViewer from "react-simple-image-viewer";
import ImageCard, { ImageItem } from "../components/ImageCard";
import { normalizeImageData } from "../utils/normalizeImage";

const TYPES = ["all", "attachments", "proxy", "broken"] as const;
type ImageType = (typeof TYPES)[number];

const tabIcons = {
  all: <IconPhoto size={14} />,
  attachments: <IconSettings size={14} />,
  proxy: <IconMessageCircle size={14} />,
  broken: <IconAlertCircle size={14} />,
};

const ImageGallery: React.FC = () => {
  const [type, setType] = useState<ImageType>("all");
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openImageViewer = useCallback((index: number) => {
    setCurrentImageIndex(index);
    setIsViewerOpen(true);
  }, []);

  const closeImageViewer = () => {
    setCurrentImageIndex(0);
    setIsViewerOpen(false);
  };

  useEffect(() => {
    setLoading(true);
    setError(null);

    const url = `https://scrapped-images-bonus-backend.vercel.app/api/images/${type}?page=${page}&limit=50`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch images");
        return res.json();
      })
      .then((data) => {
        const normalizedImages = normalizeImageData(data.images || [], type);
        setImages(normalizedImages);
        setTotalPages(data.totalPages || 1);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [type, page]);

  const viewerImages = useMemo(() => images.map((img) => img.image), [images]);

  return (
    <div style={{ padding: "2rem", minHeight: "100vh", background: "#f8f9fa" }}>
      <Center mb="md">
        <Title order={2}>Image Gallery</Title>
      </Center>

      <Tabs
        value={type}
        onChange={(val) => {
          setType(val as ImageType);
          setPage(1);
        }}
        keepMounted={false}
      >
        <Tabs.List grow>
          {TYPES.map((t) => (
            <Tabs.Tab key={t} value={t} leftSection={tabIcons[t]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        {TYPES.map((t) => (
          <Tabs.Panel key={t} value={t} pt="xl">
            {loading ? (
              <Center h={300}>
                <Loader />
              </Center>
            ) : error ? (
              <Center h={300}>
                <Text color="red">{error}</Text>
              </Center>
            ) : images.length === 0 ? (
              <Center
                h={300}
                style={{ textAlign: "center", flexDirection: "column" }}
              >
                <Text color="red" size="lg">
                  No images found.
                </Text>
                <Text color="dimmed" size="sm">
                  Try selecting a different category.
                </Text>
              </Center>
            ) : (
              <>
                <SimpleGrid
                  cols={{ base: 1, sm: 2, lg: 4 }}
                  spacing={{ base: "sm", sm: "md" }}
                  verticalSpacing={{ base: "md", sm: "xl" }}
                >
                  {images.map((img, idx) => (
                    <ImageCard
                      key={img.filename}
                      img={img}
                      idx={idx}
                      onClick={openImageViewer}
                    />
                  ))}
                </SimpleGrid>

                <Group mt="xl" justify="center">
                  <Pagination
                    total={totalPages}
                    value={page}
                    onChange={setPage}
                    mt="sm"
                  />
                </Group>

                {isViewerOpen && (
                  <ImageViewer
                    src={viewerImages}
                    currentIndex={currentImageIndex}
                    onClose={closeImageViewer}
                    closeOnClickOutside={true}
                    disableScroll={false}
                    backgroundStyle={{ backgroundColor: "rgba(0, 0, 0, 0.9)" }}
                  />
                )}
              </>
            )}
          </Tabs.Panel>
        ))}
      </Tabs>
    </div>
  );
};

export default ImageGallery;

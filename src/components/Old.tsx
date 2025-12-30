import React, { useEffect, useState } from "react";
import {
  Card,
  Image,
  Text,
  Center,
  Loader,
  Title,
  Stack,
  Tabs,
  Pagination,
  Group,
  SimpleGrid,
} from "@mantine/core";
import {
  IconPhoto,
  IconMessageCircle,
  IconSettings,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

// Type Definitions
interface ImageItem {
  image: string;
  author: string;
  memberStatus: string;
  date: string;
  filename: string;
}

const TYPES = ["all", "proxy", "attachments"] as const;
type ImageType = (typeof TYPES)[number];

const tabIcons = {
  all: <IconPhoto size={14} />,
  proxy: <IconMessageCircle size={14} />,
  attachments: <IconSettings size={14} />,
};

const ImageGallery: React.FC = () => {
  const [type, setType] = useState<ImageType>("all");
  const navigate = useNavigate();
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const getPaths = () => {
    return {
      folderPath: localStorage.getItem("folderPath") || "",
      excelPath: localStorage.getItem("excelPath") || "",
    };
  };

  useEffect(() => {
    const { folderPath, excelPath } = getPaths();

    if (!folderPath || !excelPath) {
      setLoading(false);
      navigate("/");
      return;
    }
    setLoading(true);

    const url = `http://localhost:5000/api/images/${type}?page=${page}&limit=50&folderPath=${encodeURIComponent(
      folderPath
    )}&excelPath=${encodeURIComponent(excelPath)}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch images");
        return res.json();
      })
      .then((data) => {
        setImages(data.images || []);
        setTotalPages(data.totalPages || 1);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [type, page]);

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
                  spacing={{ base: 10, sm: "xl" }}
                  verticalSpacing={{ base: "md", sm: "xl" }}
                >
                  {images.map((img, idx) => (
                    <Card key={idx} withBorder padding="md">
                      <Card.Section>
                        <Image
                          src={`http://localhost:5000${img.image}`}
                          height={200}
                          alt={`img-${idx}`}
                          fit="cover"
                        />
                      </Card.Section>

                      <Stack mt="sm">
                        <Text size="sm">
                          <strong>Author:</strong> {img.author}
                        </Text>
                        <Text size="sm">
                          <strong>Status:</strong> {img.memberStatus}
                        </Text>
                        <Text size="sm">
                          <strong>Date:</strong> {img.date}
                        </Text>
                        <Text size="xs" color="dimmed">
                          Filename: {img.filename}
                        </Text>
                      </Stack>
                    </Card>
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
              </>
            )}
          </Tabs.Panel>
        ))}
      </Tabs>
    </div>
  );
};

export default ImageGallery;

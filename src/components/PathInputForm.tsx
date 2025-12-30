import React, { useState } from "react";
import {
  TextInput,
  Button,
  Group,
  Container,
  Title,
  Alert,
  Box,
  Text,
  Loader,
  Paper,
} from "@mantine/core";
import { IconPhotoScan, IconFileTypeXls } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

// Main Form Component
const PathInputForm: React.FC = () => {
  const navigate = useNavigate();
  const [folderPath, setFolderPath] = useState<string>("");
  const [excelPath, setExcelPath] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async () => {
    // Validation for empty paths
    if (!folderPath || !excelPath) {
      setError("Both folder path and Excel file path are required.");
      return;
    }

    // Store paths in localStorage
    localStorage.setItem("folderPath", folderPath);
    localStorage.setItem("excelPath", excelPath);

    // Show loading state
    setLoading(true);
    setError(null);

    try {
      // Send paths to the server
      const response = await fetch(
        `http://localhost:5000/api/paths?folderPath=${encodeURIComponent(
          folderPath
        )}&excelPath=${encodeURIComponent(excelPath)}`
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "An unknown error occurred.");
        setLoading(false);
        return;
      }

      // Navigate to the gallery page if everything is okay
      navigate("/gallery", { replace: true });
    } catch (error: any) {
      setLoading(false);
      setError(error.message || "An error occurred.");
      console.log(error);
    }
  };

  return (
    <Container w={700} mt="xl">
      <Title order={2} ta="center" mb="xl">
        Provide Paths for Images Folder and Excel File
      </Title>

      {error && (
        <Alert title="Error" color="red" mb="md">
          {error}
        </Alert>
      )}

      {/* Instructions in a Mantine Paper with Border */}
      <Paper withBorder p="md" radius="md" mb="md">
        <Text size="sm" mb="md">
          Please ensure you have the following structure before submitting:
        </Text>
        <Text size="sm" mb="xs">
          <strong>images/</strong> folder containing the following subfolders:
        </Text>
        <Box ml="md" mb="xs">
          <Text size="sm">
            📂 <strong>all/</strong> → Contains all images
          </Text>
          <Text size="sm">
            📂 <strong>attachments/</strong> → Attachment-type images
          </Text>
          <Text size="sm">
            📂 <strong>broken/</strong> → Broken images
          </Text>
          <Text size="sm">
            📂 <strong>proxy/</strong> → Proxy images
          </Text>
        </Box>
        <Text size="sm" fw={500}>
          Additionally, make sure there is a <strong>metadata.xlsx</strong> file
          in place.
        </Text>
      </Paper>

      {/* Skip and Go to Gallery Button */}
      {/* <Box mt="md" ta="center">
        <Text size="sm" c="dimmed" mb="xs">
          Already have the required folder & file structure?
        </Text>
        <Button
          variant="light"
          color="gray"
          onClick={() => navigate("/gallery")}
          leftSection={<IconPhotoScan size={18} />}
        >
          Skip and Go to Gallery
        </Button>
      </Box> */}

      {/* Form Inputs */}
      <Box>
        {/* Form Fields */}
        <TextInput
          label="Folder Path (Images)"
          placeholder="e.g., C:/my_images"
          leftSection={<IconPhotoScan stroke={1} />}
          value={folderPath}
          onChange={(e) => setFolderPath(e.target.value)}
          mb="md"
          disabled={loading} // Disable while loading
        />

        <TextInput
          label="Excel File Path (Metadata)"
          placeholder="e.g., C:/metadata/metadata.xlsx"
          leftSection={<IconFileTypeXls stroke={1} />}
          value={excelPath}
          onChange={(e) => setExcelPath(e.target.value)}
          mb="md"
          disabled={loading} // Disable while loading
        />

        {/* Loading indicator overlay */}
        {loading && (
          <Box>
            <Loader size="xl" variant="dots" />
          </Box>
        )}
      </Box>

      {/* Submit Button */}
      <Group grow justify="center" mb="lg">
        <Button
          onClick={handleSubmit}
          loading={loading}
          disabled={loading}
          color="blue"
        >
          Submit
        </Button>
      </Group>
    </Container>
  );
};

export default PathInputForm;

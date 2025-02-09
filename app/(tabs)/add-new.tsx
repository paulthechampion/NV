import React, { Fragment, useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { ErrorMessage, Formik } from "formik";
import * as Yup from "yup";

import { Box } from "@/components/ui/box";
import { Input, InputField } from "@/components/ui/input";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectInput,
  SelectIcon,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectItem,
} from "@/components/ui/select";
import { ChevronDownIcon } from "@/components/ui/icon";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { Container } from "@/components/ui/custom";

type AddNewInput = {
  title: string;
  description: string;
  type: string;
  video: string;
};

const AddNewSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  type: Yup.string().required("Type is required"),
  video: Yup.string().required("Video is required"),
});

export default function AddNewScreen() {
  const initialValues: AddNewInput = {
    title: "",
    description: "",
    type: "",
    video: "",
  };

  const onSubmit = (values: AddNewInput) => {
    console.log(values);
  };

  const [video, setVideo] = useState<string | null>(null);

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["videos"],
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setVideo(result.assets[0].uri);
    }
  };

  return (
    <Container>
      <Box className="px-8 mt-6">
        <Formik
          initialValues={initialValues}
          validationSchema={AddNewSchema}
          onSubmit={onSubmit}
        >
          {({ ...formProps }) => (
            <Fragment>
              <VStack space="xl">
                <VStack space="xs">
                  <Text className="font-kenia text-4xl text-gold">
                    New Auction or Sell Item
                  </Text>
                  <Text className="font-montserrat-regular text-sm">
                    Fill in the details below to create a new post.
                  </Text>
                  <Text className="font-montserrat-regular text-sm">
                    Select a video to upload.
                  </Text>
                  <Text className="font-montserrat-regular text-sm">
                    Once finalized, click on the "Submit" button.
                  </Text>
                </VStack>

                <VStack space="xs">
                  <Input className="h-[60] border-gray-600 border-[1.5px] bg-gray-50 rounded-lg m-0">
                    <InputField
                      className=" font-montserrat-light text-xs m-0"
                      {...formProps.getFieldProps("title")}
                      placeholder="Title"
                    />
                  </Input>
                  <ErrorMessage name="title" />
                </VStack>

                <VStack space="xs">
                  <Textarea className="border-gray-600 border-[1.5px] bg-gray-50 rounded-lg m-0">
                    <TextareaInput
                      className="font-montserrat-light text-xs m-0"
                      {...formProps.getFieldProps("description")}
                      placeholder="Description"
                    />
                  </Textarea>
                  <ErrorMessage name="description" />
                </VStack>

                <VStack>
                  <Select
                    selectedValue={formProps.values.type}
                    onValueChange={(val) =>
                      formProps.setFieldValue("type", val)
                    }
                  >
                    <SelectTrigger
                      variant="outline"
                      size="sm"
                      className="h-[60] border-gray-600 border-[1.5px] bg-gray-50 rounded-lg m-0 justify-between"
                    >
                      <SelectInput placeholder="Select option" />
                      <SelectIcon className="mr-3" as={ChevronDownIcon} />
                    </SelectTrigger>
                    <SelectPortal>
                      <SelectBackdrop />
                      <SelectContent className="pb-14 px-3">
                        <SelectDragIndicatorWrapper>
                          <SelectDragIndicator />
                        </SelectDragIndicatorWrapper>
                        <SelectItem
                          className="h-[60] rounded-xl mt-2"
                          label="Auction"
                          value="auction"
                        />
                        <SelectItem
                          className="h-[60] rounded-xl"
                          label="Sale"
                          value="sale"
                        />
                      </SelectContent>
                    </SelectPortal>
                  </Select>
                </VStack>

                <Button
                  className="h-[60] rounded-lg  border-gray-600 border-[1.5px]"
                  variant="outline"
                  action="primary"
                  onPress={pickImage}
                >
                  <ButtonText
                    size="sm"
                    className="font-montserrat-light text-xs"
                  >
                    Select Video
                  </ButtonText>
                </Button>
                <Button className="h-[60] bg-gold" isDisabled={!video}>
                  <ButtonText>Next</ButtonText>
                </Button>
              </VStack>
            </Fragment>
          )}
        </Formik>
      </Box>
    </Container>
  );
}

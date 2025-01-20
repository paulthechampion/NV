import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SvgIconProps } from "./types";

const CommentsIcon: React.FC<SvgIconProps> = ({
  fillColor = "#fff",
  ...props
}) => {
  return (
    <Svg width={40} height={40} viewBox="0 0 40 40" fill="none" {...props}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20 0C8.954 0 0 8.954 0 20a19.94 19.94 0 001.902 8.524l-1.86 9.074a2 2 0 002.36 2.36l9.074-1.86c2.588 1.22 5.48 1.9 8.524 1.9 11.046 0 20-8.952 20-20 0-11.044-8.954-20-20-20V0z"
        fill={fillColor}
      />
    </Svg>
  );
};

export default CommentsIcon;

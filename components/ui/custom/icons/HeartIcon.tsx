import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SvgIconProps } from "./types";

const HeartIcon: React.FC<SvgIconProps> = ({
  fillColor = "#FFFFFF",
  ...props
}) => {
  return (
    <Svg width={44} height={39} viewBox="0 0 44 39" fill="none" {...props}>
      <Path
        d="M13 2C6.925 2 2 6.925 2 13c0 11 13 21 20 23.326C29 34 42 24 42 13c0-6.075-4.925-11-11-11-3.72 0-7.01 1.847-9 4.674A10.986 10.986 0 0013 2z"
        fill={fillColor}
        stroke={fillColor}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default HeartIcon;

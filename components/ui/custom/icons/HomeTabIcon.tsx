import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SvgIconProps } from "./types";

const HomeTabIcon: React.FC<SvgIconProps> = ({
  fillColor = "#FFF",
  ...props
}) => {
  return (
    <Svg width={34} height={34} viewBox="0 0 34 34" fill="none" {...props}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1.2 10.038c-.867 1.579-.867 3.487-.867 7.3v2.537c0 6.5 0 9.752 1.954 11.772 1.951 2.02 5.095 2.02 11.38 2.02h6.666c6.285 0 9.429 0 11.38-2.02 1.954-2.02 1.954-5.27 1.954-11.772V17.34c0-3.815 0-5.722-.867-7.302-.863-1.581-2.445-2.561-5.607-4.525L23.86 3.445C20.518 1.37 18.847.333 17 .333c-1.847 0-3.517 1.037-6.86 3.112L6.807 5.513C3.645 7.477 2.065 8.457 1.2 10.038zM15.75 27a1.25 1.25 0 102.5 0v-5a1.25 1.25 0 00-2.5 0v5z"
        fill={fillColor}
      />
    </Svg>
  );
};

export default HomeTabIcon;

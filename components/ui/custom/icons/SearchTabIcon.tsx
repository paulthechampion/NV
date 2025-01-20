import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { SvgIconProps } from "./types";

const SearchTabIcon: React.FC<SvgIconProps> = ({ fillColor, ...props }) => {
  return (
    <Svg width={28} height={34} viewBox="0 0 28 34" fill="none" {...props}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14 .333C6.637.333.667 6.41.667 13.905c0 7.437 4.255 16.117 10.895 19.218a5.75 5.75 0 004.876 0c6.64-3.103 10.895-11.78 10.895-19.216C27.333 6.408 21.363.333 14 .333zM7.75 13.667a6.25 6.25 0 1111.467 3.441l1.503 1.512a1.25 1.25 0 01-1.773 1.762l-1.495-1.504a6.25 6.25 0 01-9.702-5.211zm2.5 0a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0z"
        fill={fillColor}
      />
    </Svg>
  );
};

export default SearchTabIcon;

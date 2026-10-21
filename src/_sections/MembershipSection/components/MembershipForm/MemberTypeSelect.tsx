import {
  memberTypeAgeLabel,
  memberTypeLabels,
  type MemberType,
} from "../../types/types";
import styles from "./MembershipForm.module.scss";

type MemberTypeSelectProps = {
  value: MemberType;
  onChange: (type: MemberType) => void;
};

export const MemberTypeSelect = ({
  value,
  onChange,
}: MemberTypeSelectProps) => (
  <fieldset className={styles.optionGroup}>
    <legend className={styles.label}>Typ av medlemskap</legend>
    {(Object.keys(memberTypeLabels) as MemberType[]).map((type) => (
      <label key={type} className={styles.radio}>
        <input
          type="radio"
          name="memberType"
          value={type}
          checked={value === type}
          onChange={() => onChange(type)}
        />
        {memberTypeLabels[type]}
        <span className={styles.radioPrice}>{memberTypeAgeLabel(type)}</span>
      </label>
    ))}
  </fieldset>
);

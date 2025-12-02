import BirthdayCake from "../BirthdayCake";

export default function BirthdayCakeExample() {
  return (
    <BirthdayCake onAllCandlesLit={() => console.log("All candles lit!")} />
  );
}

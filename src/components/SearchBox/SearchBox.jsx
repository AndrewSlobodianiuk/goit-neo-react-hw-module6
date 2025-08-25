import { useDispatch, useSelector } from "react-redux";
import { changeFilter } from "../../redux/filtersSlice";
import styles from "./SearchBox.module.css";

export default function SearchBox() {
    const dispatch = useDispatch();
    const value = useSelector(state => state.filters.name);

    return (
        <input
            className={styles.input}
            type="text"
            placeholder="Пошук"
            value={value}
            onChange={e => dispatch(changeFilter(e.target.value))}
        />
    );
}
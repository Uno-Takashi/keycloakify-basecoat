import type { DescriptionListProps, ItemListProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

/** Basecoat's table, with the terms as the headers of the rows. Long values wrap. */
export function DescriptionList(props: DescriptionListProps) {
    const { id, items } = props;

    return (
        <div className="table-container">
            <table id={id} className="table">
                <tbody>
                    {items.map(({ key, term, description, descriptionId }) => (
                        <tr key={key}>
                            <th scope="row" className="h-auto py-2 align-top whitespace-normal">
                                {term}
                            </th>
                            <td id={descriptionId} className="align-top whitespace-normal wrap-anywhere">
                                {description}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/** Tailwind's reset removes the markers of every list; a list that is not `plain` gets them back. */
export function ItemList(props: ItemListProps) {
    const { id, ordered = false, plain = false, className, items } = props;

    const ListTag = ordered ? "ol" : "ul";

    return (
        <ListTag
            id={id}
            className={cx(
                "flex flex-col gap-2",
                !plain && "ps-5",
                !plain && (ordered ? "list-decimal" : "list-disc"),
                className
            )}
        >
            {items.map(({ key, id: itemId, content }) => (
                <li key={key} id={itemId}>
                    {content}
                </li>
            ))}
        </ListTag>
    );
}

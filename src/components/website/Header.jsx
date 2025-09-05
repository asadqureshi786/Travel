import logo from '../../assets/images/logo.png';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

export default function Header() {
  const navItem = [
    { name: "Destination", link: "" },
    { name: "Hotels", link: "" },
    { name: "Flights", link: "" },
    { name: "Bookings", link: "" },
    { name: "Login", link: "" },
  ]
  return (
    <>
      <div className="header flex justify-between items-center pt-10 ">
        <a href="">
          <img src={logo} alt="" className='w-[120px]  max-w-full h-auto' />
        </a>
        <div className="flex gap-12 items-center">
          <ul className='flex gap-16' >
            {
              navItem.map((item, index) => (
                <li><a href="" className='text-[15px]  font-[500]' >{item.name}</a></li>
              ))
            }
          </ul>
          <div className="flex gap-8">
            <button class="btn-header">Signup</button>
            <div className="flex justify-center items-center">
              <Menu>
                <MenuButton className=" data-focus:outline-none data-focus:border-none text-[15px] font-[500]">
                  EN
                  {/* <ChevronDownIcon className="size-4 fill-white/60" /> */}
                </MenuButton>

                <MenuItems
                  transition
                  anchor="bottom end"
                  className="w-52 origin-top-right  rounded-xl -translate-y-[-10px]  border border-black/10 bg-white/1 p-1 text-sm/6 text-black transition duration-100 ease-out [--anchor-gap:--spacing(1)] focus:outline-none data-closed:scale-95 data-closed:opacity-0"
                >
                  <MenuItem>
                    <button className="group cursor-pointer flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10">
                      {/* <PencilIcon className="size-4 fill-white/30" /> */}
                      Edit
                      <kbd className="ml-auto hidden font-sans text-xs text-black/50 group-data-focus:inline">⌘E</kbd>
                    </button>
                  </MenuItem>
                  <MenuItem>
                    <button className="group cursor-pointer flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10">
                      {/* <Square2StackIcon className="size-4 fill-white/30" /> */}
                      Duplicate
                      <kbd className="ml-auto hidden font-sans text-xs text-black/50 group-data-focus:inline">⌘D</kbd>
                    </button>
                  </MenuItem>
                  <div className="my-1 h-px bg-white/5" />
                  <MenuItem>
                    <button className="group cursor-pointer flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10">
                      {/* <ArchiveBoxXMarkIcon className="size-4 fill-white/30" /> */}
                      Archive
                      <kbd className="ml-auto hidden font-sans text-xs text-black/50 group-data-focus:inline">⌘A</kbd>
                    </button>
                  </MenuItem>
                  <MenuItem>
                    <button className="group cursor-pointer flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10">
                      {/* <TrashIcon className="size-4 fill-white/30" /> */}
                      Delete
                      <kbd className="ml-auto hidden font-sans text-xs text-black/50 group-data-focus:inline">⌘D</kbd>
                    </button>
                  </MenuItem>
                </MenuItems>
              </Menu>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
